**Check-in interval:** How often must the owner prove they're still active?

For example:

```
1 day
7 days
30 days
90 days
```

So if they select **7 days**:

```
Day 0
Vault created
        ↓
Day 7
Must check in
        ↓
"I am Active"
        ↓
Next check = Day 14
```

If they don't check in: (if they select 3 days as grace period)

```
Day 7
Missed check-in
        ↓
Grace period starts
        ↓
Day 10
Grace period ends
        ↓
Vault released
```

That's where `gracePeriod` comes in.