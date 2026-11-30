              POST /payment
                   ↓
         Idempotency-Key: ABC123
                   ↓
              Node.js API
                   ↓
          Check Redis/Database
             ↙           ↘
          Exists        Doesn't exist
             ↓               ↓
       Return old       Process payment
          result              ↓
                              ↓
                     Save ABC123 + result
                              ↓
                         Response