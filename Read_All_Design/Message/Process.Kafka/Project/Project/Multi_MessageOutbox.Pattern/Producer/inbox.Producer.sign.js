await producer.send({
  topic: "signUp_user",
  messages: [
    {
      key: email,
      value: JSON.stringify({
        eventId: uuidv4(),   // IMPORTANT
        email
      }),
    },
  ],
});
