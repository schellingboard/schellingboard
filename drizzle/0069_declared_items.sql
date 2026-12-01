CREATE TABLE `declared_items` (
	`kind` text NOT NULL,
	`key` text NOT NULL,
	`item_id` text NOT NULL,
	PRIMARY KEY(`kind`, `key`)
);
