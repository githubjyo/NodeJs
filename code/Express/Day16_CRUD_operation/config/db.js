const mongoose= require('mongoose')
// const connection = mongoose.connect('mongodb+srv://ghugejyoti7:jyoti%40711@cluster0.df4kzve.mongodb.net/mydb')

// .then(()=>{
//     console.log('connection successfully !!')
// })
// .catch((err)=>{
//     console.log('failed to conncet')
// })

// module.exports={connection}

const connection = (async () => {
    try {

        await mongoose.connect('mongodb+srv://ghugejyoti7:jyoti%40711@cluster0.df4kzve.mongodb.net/mydb')
        console.log("Connection Successfully ✅")

        //Connection ready state

        // 0 = disconnected
        // 1 = connected
        // 2 = connecting
        // 3 = disconnecting
        // 99 = uninitialized
        console.log(mongoose.connection.readyState)

    } catch (err) {
        console.log("DB Connection Faild", err)
        console.log(mongoose.connection.readyState)

    }

})

connection()


module.exports = { connection }