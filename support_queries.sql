-- Fictional data for the résumé portfolio demo.
CREATE TABLE IF NOT EXISTS support_tickets (
    ticket_id INTEGER PRIMARY KEY,
    subject TEXT NOT NULL,
    category TEXT NOT NULL,
    status TEXT NOT NULL,
    opened_at TEXT NOT NULL
);

INSERT OR IGNORE INTO support_tickets VALUES
    (101, 'Check rejected claim batch', 'Billing', 'Open', '2026-11-16'),
    (102, 'Reset multi-factor authentication', 'Access', 'Open', '2026-11-17'),
    (103, 'Review remittance import', 'Billing', 'Closed', '2026-11-17'),
    (104, 'Investigate missing payer response', 'Billing', 'Open', '2026-11-19'),
    (105, 'Verify eligibility response', 'Eligibility', 'Open', '2026-11-20'),
    (106, 'Restore account access', 'Access', 'Closed', '2026-11-20');

-- demo: Oldest open access tickets
SELECT ticket_id AS "Ticket", subject AS "Subject", opened_at AS "Opened"
FROM support_tickets
WHERE category = 'Access' AND status = 'Open'
ORDER BY opened_at, ticket_id;

-- demo: Oldest open tickets
SELECT ticket_id AS "Ticket", subject AS "Subject", opened_at AS "Opened"
FROM support_tickets
WHERE status = 'Open'
ORDER BY opened_at, ticket_id;

-- demo: Open tickets by category
SELECT category AS "Category", COUNT(*) AS "Open tickets"
FROM support_tickets
WHERE status = 'Open'
GROUP BY category
ORDER BY COUNT(*) DESC, category;

-- demo: Closed tickets by date opened
SELECT ticket_id AS "Ticket", subject AS "Subject", opened_at AS "Opened"
FROM support_tickets
WHERE status = 'Closed'
ORDER BY opened_at DESC, ticket_id DESC;
