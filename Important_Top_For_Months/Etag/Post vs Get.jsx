MongoDB unique
     ↓
"Can two records have the same value?"
     ↓
NO


ETag
     ↓
"Has this response/resource changed?"
     ↓
YES → 200
NO  → 304




Why not normally POST?

POST usually means:

"Create/process something."

Example:

POST /users

{
  "name": "Jugal",
  "age": 26
}

You're asking the server to do something, such as create a new user.

There's usually no point asking:

"Has my POST request changed?"

The important thing is whether the operation succeeded:

201 Created

or:

400 Bad Request

etc.