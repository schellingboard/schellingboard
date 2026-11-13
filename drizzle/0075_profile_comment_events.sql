PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_profile_comments` (
	`comment_id` text PRIMARY KEY NOT NULL,
	`profile_id` text NOT NULL,
	`event_id` text NOT NULL,
	FOREIGN KEY (`comment_id`) REFERENCES `comments`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`profile_id`) REFERENCES `guests`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`event_id`) REFERENCES `events`(`id`) ON UPDATE no action ON DELETE cascade
);--> statement-breakpoint
WITH RECURSIVE placed(comment_id, profile_id, event_id) AS (
	SELECT pc.`comment_id`, pc.`profile_id`,
		CASE WHEN (SELECT count(*) FROM `events`) = 1 THEN (SELECT `id` FROM `events`)
		ELSE COALESCE(
			(SELECT e.`id` FROM `events` e
				JOIN `event_guests` a ON a.`event_id` = e.`id` AND a.`guest_id` = c.`author_id`
				JOIN `event_guests` s ON s.`event_id` = e.`id` AND s.`guest_id` = pc.`profile_id`
				ORDER BY e.`rowid` DESC LIMIT 1),
			(SELECT e.`id` FROM `events` e
				JOIN `event_guests` s ON s.`event_id` = e.`id` AND s.`guest_id` = pc.`profile_id`
				ORDER BY e.`rowid` DESC LIMIT 1),
			(SELECT e.`id` FROM `events` e
				JOIN `event_guests` a ON a.`event_id` = e.`id` AND a.`guest_id` = c.`author_id`
				ORDER BY e.`rowid` DESC LIMIT 1)
		) END
	FROM `profile_comments` pc JOIN `comments` c ON c.`id` = pc.`comment_id`
	WHERE c.`parent_id` IS NULL
	UNION ALL
	SELECT pc.`comment_id`, pc.`profile_id`, placed.event_id
	FROM `profile_comments` pc
		JOIN `comments` c ON c.`id` = pc.`comment_id`
		JOIN placed ON c.`parent_id` = placed.comment_id
)
INSERT INTO `__new_profile_comments` (`comment_id`, `profile_id`, `event_id`)
SELECT comment_id, profile_id, event_id FROM placed WHERE event_id IS NOT NULL;--> statement-breakpoint
DELETE FROM `comment_likes` WHERE `comment_id` IN (SELECT `comment_id` FROM `profile_comments`)
	AND `comment_id` NOT IN (SELECT `comment_id` FROM `__new_profile_comments`);--> statement-breakpoint
DELETE FROM `comments` WHERE `id` IN (SELECT `comment_id` FROM `profile_comments`)
	AND `id` NOT IN (SELECT `comment_id` FROM `__new_profile_comments`);--> statement-breakpoint
DROP TABLE `profile_comments`;--> statement-breakpoint
ALTER TABLE `__new_profile_comments` RENAME TO `profile_comments`;--> statement-breakpoint
CREATE INDEX `profile_comments_profile_idx` ON `profile_comments` (`profile_id`,`event_id`);--> statement-breakpoint
PRAGMA foreign_keys=ON;
