const EventEmitter = require('events');

class ChangeStreamBroadcaster extends EventEmitter {
  broadcastInsert(collectionName, document) {
    this.emit('change', {
      operationType: 'insert',
      ns: { coll: collectionName },
      fullDocument: document,
      timestamp: new Date().toISOString()
    });
  }

  broadcastUpdate(collectionName, documentId, updatedFields) {
    this.emit('change', {
      operationType: 'update',
      ns: { coll: collectionName },
      documentKey: { _id: documentId },
      updateDescription: { updatedFields },
      timestamp: new Date().toISOString()
    });
  }
}

const syncStream = new ChangeStreamBroadcaster();
module.exports = { syncStream };
