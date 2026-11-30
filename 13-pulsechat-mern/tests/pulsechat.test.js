const test = require('node:test');
const assert = require('node:assert/strict');

const { chatRooms, createChatRoom, DELIVERY_STATUS } = require('../mongo_models/schemas');
const { handleGetRooms, handleSendMessage, handleUpdateDelivery, handleGetMessages } = require('../express_api/routes');
const { syncStream } = require('../realtime_sync/changeStream');
const { ChatUIState } = require('../react_chat_ui/chatState');

test('PulseChat MERN Messaging Workspace Test Suite', async (t) => {
  let room1, room2;
  const userA = 'Alice';
  const userB = 'Bob';

  await t.test('Step 1: MongoDB Schemas & Chat Room Document Modeling', () => {
    room1 = createChatRoom({ name: 'Architecture Sync', participants: [userA, userB] });
    room2 = createChatRoom({ name: 'Weekend Hangout', participants: [userA, 'Charlie'] });

    assert.ok(room1._id.startsWith('room_'));
    assert.equal(room1.name, 'Architecture Sync');
    assert.equal(room1.participants.length, 2);
    assert.equal(chatRooms.length, 2);
  });

  await t.test('Step 2 & 4: Live Change-Stream Broadcasting & Real-Time Sync', (t, done) => {
    const receivedEvents = [];

    const unsubscribe = (evt) => {
      receivedEvents.push(evt);
      if (receivedEvents.length === 2) {
        assert.equal(receivedEvents[0].operationType, 'insert');
        assert.equal(receivedEvents[0].fullDocument.text, 'Hey Bob, change streams are live!');
        assert.equal(receivedEvents[1].operationType, 'update');
        assert.equal(receivedEvents[1].updateDescription.updatedFields.status, DELIVERY_STATUS.READ);
        syncStream.off('change', unsubscribe);
        done();
      }
    };

    syncStream.on('change', unsubscribe);

    // Send message triggers insert
    const msg = handleSendMessage({
      roomId: room1._id,
      sender: userA,
      text: 'Hey Bob, change streams are live!'
    });
    assert.equal(msg.status, DELIVERY_STATUS.SENT);

    // Update delivery triggers update
    handleUpdateDelivery(msg._id, DELIVERY_STATUS.READ);
  });

  await t.test('Step 3: React Split-Pane UI State & Room Filter Search', () => {
    const ui = new ChatUIState();
    ui.setActiveRoom(room1._id);
    assert.equal(ui.activeRoomId, room1._id);

    // Search filter
    const searchResults = handleGetRooms('Architecture');
    assert.equal(searchResults.length, 1);
    assert.equal(searchResults[0].name, 'Architecture Sync');

    // Messages hydration
    const msgs = handleGetMessages(room1._id);
    assert.equal(msgs.length, 1);
    assert.equal(msgs[0].status, DELIVERY_STATUS.READ);
  });
});
