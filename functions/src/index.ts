import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin'

admin.initializeApp()
const env = functions.config();

import * as algoliasearch from 'algoliasearch'

//initialize Algolia Client
const client = algoliasearch(env.algolia.appid, env.algolia.apikey)
const index = client.initIndex('cattle')

exports.indexCattle = functions.firestore
  .document('cattle/{animalId}')
  .onCreate((snap, context) => {
    const data = snap.data()
    const objectId = snap.id

    //add data to the algolia index
    return index.addObject({
      objectId,
      ...data
    })
  })

  exports.unindexCattle = functions.firestore
    .document('cattle/{animalId}')
    .onDelete((snap, context) => {
      const objectId = snap.id

      //delete an id from the indexCattle
      return index.deleteObject(objectId)
    })
