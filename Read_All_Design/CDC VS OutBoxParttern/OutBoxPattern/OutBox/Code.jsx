const events = await Outbox.find({
    status: "pending"
});

for (const event of events) {

    await producer.send({
        topic: "messages",
        messages: [
            {
                value: JSON.stringify(event.data)
            }
        ]
    });

    await Outbox.updateOne(
        { _id: event._id },
        { status: "sent" }
    );
}

