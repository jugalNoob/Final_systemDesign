function jitterStart(base = 100, attempt = 0, max = 1000) {

    // Step 1: Calculate exponential delay
    let backoff = Math.min(
        base * Math.pow(2, attempt),
        max
    );

    // Step 2: Generate random delay (0 to backoff)
    let jitter = Math.floor(Math.random() * backoff);

    // Step 3: Return total wait time
    return backoff + jitter;
}