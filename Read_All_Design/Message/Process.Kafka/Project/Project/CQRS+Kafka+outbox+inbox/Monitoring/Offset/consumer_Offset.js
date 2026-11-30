consumer.run({
  autoCommit: false,
  eachMessage: async ({ topic, partition, message }) => {

    const data = JSON.parse(
      message.value.toString()
    );

    await saveToMongo(data);


    
console.log({


  topic,
  partition,
  offset: message.offset,


});


    await consumer.commitOffsets([
      {
        topic,
        partition,
        offset:
          (Number(message.offset) + 1).toString(),
      },
    ]);
  },
});