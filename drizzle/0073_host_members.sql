INSERT OR IGNORE INTO `event_guests` (`event_id`, `guest_id`)
SELECT s.`event_id`, sh.`guest_id` FROM `session_hosts` sh JOIN `sessions` s ON s.`id` = sh.`session_id`;--> statement-breakpoint
INSERT OR IGNORE INTO `event_guests` (`event_id`, `guest_id`)
SELECT p.`event_id`, ph.`guest_id` FROM `proposal_hosts` ph JOIN `session_proposals` p ON p.`id` = ph.`proposal_id`;
