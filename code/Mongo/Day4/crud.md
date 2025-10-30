***Upadate crud***

C:\Users\DELL>mongosh
Current Mongosh Log ID: 6901d2c16aa3d57c8dcebea3
Connecting to:          mongodb://127.0.0.1:27017/?directConnection=true&serverSelectionTimeoutMS=2000&appName=mongosh+2.5.8
Using MongoDB:          8.2.1
Using Mongosh:          2.5.8

For mongosh info see: https://www.mongodb.com/docs/mongodb-shell/

------
   The server generated these startup warnings when booting
   2025-10-17T00:48:09.972+05:30: Access control is not enabled for the database. Read and write access to data and configuration is unrestricted
------

test>

test> show dbs
admin      40.00 KiB
config     36.00 KiB
local      64.00 KiB
studentdb  72.00 KiB
test       40.00 KiB
test> use studentdb
switched to db studentdb
studentdb> show collection
MongoshInvalidInputError: [COMMON-10001] 'collection' is not a valid argument for "show".
studentdb> show collections
students
studentdb> db.createCollection("users")
{ ok: 1 }
studentdb> show collections
students
users
studentdb> db.Users.insertOne({
...     "pName":"Laptop",
...     "pCategory": "Electronics",
...     "pPrice":1200000,
...     "Model":["Samsung", "Asus", "Dell","Lenova", "HP"],
...     "pFeature":{"RAM": "8GB", "ROM": "1TB", "processor": "Intel"}
... })
{
  acknowledged: true,
  insertedId: ObjectId('6901d5286aa3d57c8dcebea4')
}
studentdb> show collections
students
users
Users
studentdb> db.Users.insertMany({
...     "pName":"Laptop",
...     "pCategory": "Electronics",
...     "pPrice":1200000,
...     "Model":["Samsung", "Asus", "Dell","Lenova", "HP"],
...     "pFeature":{"RAM": "8GB", "ROM": "1TB", "processor": "Intel"}
... },
... {
...     "pName":"Mobile",
...     "pCategory": "Electronics",
...     "pPrice":10000,
...     "Model":["Samsung", "Asus", "Apple"],
...     "pFeature":{"RAM": "8GB", "ROM": "126GB", "processor": "Intel"}
... }
... )
MongoInvalidArgumentError: Argument "docs" must be an array of documents
studentdb> db.Users.insertMany([{
...     "pName":"Laptop",
...     "pCategory": "Electronics",
...     "pPrice":1200000,
...     "Model":["Samsung", "Asus", "Dell","Lenova", "HP"],
...     "pFeature":{"RAM": "8GB", "ROM": "1TB", "processor": "Intel"}
... },
... {
...     "pName":"Mobile",
...     "pCategory": "Electronics",
...     "pPrice":10000,
...     "Model":["Samsung", "Asus", "Apple"],
...     "pFeature":{"RAM": "8GB", "ROM": "126GB", "processor": "Intel"}
... }]
... )
{
  acknowledged: true,
  insertedIds: {
    '0': ObjectId('6901d5e86aa3d57c8dcebea5'),
    '1': ObjectId('6901d5e86aa3d57c8dcebea6')
  }
}
studentdb> db.Users.find({},{pName:1})
[
  { _id: ObjectId('6901d5286aa3d57c8dcebea4'), pName: 'Laptop' },
  { _id: ObjectId('6901d5e86aa3d57c8dcebea5'), pName: 'Laptop' },
  { _id: ObjectId('6901d5e86aa3d57c8dcebea6'), pName: 'Mobile' }
]
studentdb> db.Users.find({}, {pName:1,_id:0})
[ { pName: 'Laptop' }, { pName: 'Laptop' }, { pName: 'Mobile' } ]
studentdb> db.User.find({"pCategory": "Electronics"}, {"Model":1, _id:0})

studentdb> db.User.find({"pCategory": "Electronics"}, {"Model":1,_id:0})

studentdb> db.Users.find({"pCategory" :"Electronics"}, {"Model":1})
[
  {
    _id: ObjectId('6901d5286aa3d57c8dcebea4'),
    Model: [ 'Samsung', 'Asus', 'Dell', 'Lenova', 'HP' ]
  },
  {
    _id: ObjectId('6901d5e86aa3d57c8dcebea5'),
    Model: [ 'Samsung', 'Asus', 'Dell', 'Lenova', 'HP' ]
  },
  {
    _id: ObjectId('6901d5e86aa3d57c8dcebea6'),
    Model: [ 'Samsung', 'Asus', 'Apple' ]
  }
]
studentdb>  db.Users.find({"pCategory" :"Electronics"}, {"Model":1,_id:0})
[
  { Model: [ 'Samsung', 'Asus', 'Dell', 'Lenova', 'HP' ] },
  { Model: [ 'Samsung', 'Asus', 'Dell', 'Lenova', 'HP' ] },
  { Model: [ 'Samsung', 'Asus', 'Apple' ] }
]
studentdb> db.Users.updateOne({}, {$set:{"pName:DellLaptop"})
Uncaught:
SyntaxError: Unexpected token (1:48)

> 1 | db.Users.updateOne({}, {$set:{"pName:DellLaptop"})
    |                                                 ^
  2 |

studentdb> db.Users.updateOne({}, {$set:{"pName:DellLaptop"}})
Uncaught:
SyntaxError: Unexpected token (1:48)

> 1 | db.Users.updateOne({}, {$set:{"pName:DellLaptop"}})
    |                                                 ^
  2 |

studentdb> db.Users.updateOne({}, {$set:{"pName":"DellLaptop"}})
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 1,
  modifiedCount: 1,
  upsertedCount: 0
}
studentdb> db.Users.updateMany({}, {$set:{"pCategory":"Electronic Appliances"}})
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 3,
  modifiedCount: 3,
  upsertedCount: 0
}
studentdb> db.Users.upadatemany({"pName":"DellLaptop"}, {$set:{"pCategory":"Electronic"}})
TypeError: db.Users.upadatemany is not a function
studentdb>  db.Users.upadateMany({"pName":"DellLaptop"}, {$set:{"pCategory":"Electronic"}})
TypeError: db.Users.upadateMany is not a function
studentdb>  db.Users.updateMany({"pName":"DellLaptop"}, {$set:{"pCategory":"Electronic"}})
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 1,
  modifiedCount: 1,
  upsertedCount: 0
}
studentdb>  db.Users.upadatemany({"pName":"DellLaptop"}, {$unset:{"pCategory":""}})
TypeError: db.Users.upadatemany is not a function
studentdb>  db.Users.updateMany({"pName":"DellLaptop"}, {$unset:{"pCategory":""}})
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 1,
  modifiedCount: 1,
  upsertedCount: 0
}
studentdb>  db.Users.updateOne({"pName":"DellLaptop"}, {$push:{"Model":"macbook"}})
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 1,
  modifiedCount: 1,
  upsertedCount: 0
}
studentdb> db.Users.updateOne({"pName":"DellLaptop"}, {$pull:{"Model":"macbook"}})
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 1,
  modifiedCount: 1,
  upsertedCount: 0
}
studentdb> db.Users.updateOne({"pName":"DellLaptop"}, {$push:{"Model"{$each:["Redmi", "Oneplus"]}}})
Uncaught:
SyntaxError: Unexpected token (1:58)

> 1 | db.Users.updateOne({"pName":"DellLaptop"}, {$push:{"Model"{$each:["Redmi", "Oneplus"]}}})
    |                                                           ^
  2 |

studentdb>  db.Users.updateOne({"pName":"DellLaptop"}, {$push:{"Model":{$each:["Redmi", "Oneplus"]}}})
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 1,
  modifiedCount: 1,
  upsertedCount: 0
}
studentdb>