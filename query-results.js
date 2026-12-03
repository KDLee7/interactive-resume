const scenarios = [
  {
    "title": "Oldest open access tickets",
    "query": "SELECT ticket_id AS \"Ticket\", subject AS \"Subject\", opened_at AS \"Opened\"\nFROM support_tickets\nWHERE category = 'Access' AND status = 'Open'\nORDER BY opened_at, ticket_id;",
    "columns": [
      "Ticket",
      "Subject",
      "Opened"
    ],
    "rows": [
      [
        102,
        "Reset multi-factor authentication",
        "2026-11-17"
      ]
    ]
  },
  {
    "title": "Oldest open tickets",
    "query": "SELECT ticket_id AS \"Ticket\", subject AS \"Subject\", opened_at AS \"Opened\"\nFROM support_tickets\nWHERE status = 'Open'\nORDER BY opened_at, ticket_id;",
    "columns": [
      "Ticket",
      "Subject",
      "Opened"
    ],
    "rows": [
      [
        101,
        "Check rejected claim batch",
        "2026-11-16"
      ],
      [
        102,
        "Reset multi-factor authentication",
        "2026-11-17"
      ],
      [
        104,
        "Investigate missing payer response",
        "2026-11-19"
      ],
      [
        105,
        "Verify eligibility response",
        "2026-11-20"
      ]
    ]
  },
  {
    "title": "Open tickets by category",
    "query": "SELECT category AS \"Category\", COUNT(*) AS \"Open tickets\"\nFROM support_tickets\nWHERE status = 'Open'\nGROUP BY category\nORDER BY COUNT(*) DESC, category;",
    "columns": [
      "Category",
      "Open tickets"
    ],
    "rows": [
      [
        "Billing",
        2
      ],
      [
        "Access",
        1
      ],
      [
        "Eligibility",
        1
      ]
    ]
  },
  {
    "title": "Closed tickets by date opened",
    "query": "SELECT ticket_id AS \"Ticket\", subject AS \"Subject\", opened_at AS \"Opened\"\nFROM support_tickets\nWHERE status = 'Closed'\nORDER BY opened_at DESC, ticket_id DESC;",
    "columns": [
      "Ticket",
      "Subject",
      "Opened"
    ],
    "rows": [
      [
        106,
        "Restore account access",
        "2026-11-20"
      ],
      [
        103,
        "Review remittance import",
        "2026-11-17"
      ]
    ]
  }
];
