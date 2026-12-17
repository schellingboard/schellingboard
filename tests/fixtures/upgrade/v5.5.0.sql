-- Seeded database of schellingboard v5.5.0, dumped by
-- scripts/dump-release-db.ts. Fixture for the release-upgrade tests.
PRAGMA foreign_keys=OFF;
BEGIN TRANSACTION;
CREATE TABLE "__drizzle_migrations" (
				id SERIAL PRIMARY KEY,
				hash text NOT NULL,
				created_at numeric
			);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'1107df38b4290b4fe1dd281c08573221561a93785a32d0f95120bc1abb2293bb',1776427018156);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'ffba427f6f60483ba8d47ffc022d5a078e1eefa9b820e30348dd46c6ad44b0c0',1776795822236);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'356e1628cb2abed39061f9958d073374db752a99959e1c7e023f7a379ecf6340',1777365674121);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'fb0024c12ea40cacadf432c3ecf9a38f70917be2e35fb2670c72695937b5d1e8',1777369604281);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'d92e421279d2ed826852535efb5075188ad8d3a95c299ed7e9369cda390c02e6',1782260306200);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'7b4b5653b9d3666e281c52a28d9aab6f81115daf5fbd2d9b6b983f1487fcfb23',1782331084625);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'be46c00b651f68f6c13cea7c8c60ba178eac563696ee4b8abc2d891461ad8656',1782396063145);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'4b28a6d190edd34912a1d2ce998419b53ffedb1a90f2e8afa83f1a3a8fcd3670',1783004074395);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'10b65f397b8eec06313e3b9ed40bb7812bfd37a2cfea5be1b6204b419b02ae07',1782451329873);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'f573093161db7ab68113a94c5ed65e33c9a8aa6142132a331ad9adee93a4ecf2',1783287753472);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'959b1b205942f98ae1430461005c5bd8ce98e8e3f38dd2336045b34b249f3b5c',1783288151579);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'f30a6e7a956bd34d19a1f85d90a90626e1ff862ac5d3505ef701a427692222f5',1783288200000);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'0a82023b26cb7e52fac9702ce1860077669bf9f2330d296716b41e354bde723d',1783662363022);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'c001b84f21fe61e440f384051526fcd33c37494d02fbb02c6e2c701b07dc9fea',1783663059092);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'e6d5910a78cc22431175bf8d68e7977a68083d224453f1c6d6aa32295957fc71',1783757368893);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'b8c8dd4789e283a3ac5b63729cb546a5f99041d27379eb9390ed5a83f46f536a',1783801789716);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'d6bda58a06b8be594dbe2bf6d09b8fe7c6462ef825b87fe863b80ce4d8914cbf',1783803215955);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'47e5fe9f141fc5ec50b0c1eed84b1301663ac88753e3ec1a7225e21454baae58',1783841298927);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'06cec3b2494c8db2cf67f5745f3e59226ff7ee04364d6f6fd5c3a5212b91e104',1784110051953);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'e0d86b181f1852f4ff7d449d570e835ec6f1e38b61b627663c3c1572113e24db',1784367197755);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'bfa65f0fa84b99d4e420a90b7e5a7b54345fd871682dbdbaf5085da90ed4f286',1784389404349);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'d5404cae79c27b1b45c3ac2bc0683ac8183b6506156e98174ba4ebc873ba255c',1784721166667);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'2e72787d10a9ac51c279679608dd0c47f2c5c8afadf903dc851ec421dd9a6ea1',1785244239059);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'024501d900cc0ba16b52c41d7daab9f11a2aa690acc45f455bfb149f81818188',1785333843585);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'485683124132b5fe564716885bfda1a274000782dc4d37a9bc02637e74a706b3',1785596621720);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'176bc0daad9320c72598eebe3df68b9a800cc87ccf314555508c119954244676',1786525223340);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'ec198eb263ac5e33d0ab7054a24d6ccc310b3d0d5bba60735d68d00b04d4569b',1787430579703);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'813695efdf60f109d4d3a560091317140020f9d5c9229bbefc9c9bab1df74852',1787509687748);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'62f49b6a25243ffc59663107d341c5c2c353aaabefac81911148d4c383d7468a',1788001821549);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'b6397797a064d7b0ed6c8f59b0260f37f86c8664ba6aedcadefc960b9091b4d1',1788252255683);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'78be6a433f663906a763667c1896e159cbb6f4139b5d4051d0b1c01040044881',1788252381645);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'ef4112b4e9e72685b88ecff319aa0173f9c71eceb74fdfa795575577347c9a19',1788511164512);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'170003a8bcaeedacf5c275b6359c0e03f9c95a67fc8789f90cd3f4ee52f0e1ac',1788594330660);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'6b7d1c881d1f37d657e25db1c70372cc90079560b3caf68932591a51c6544a3f',1788697709228);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'7139ed3f5528a6a1e4854bae5dea43fbbcbae2d04442898340ae50bfbbeb3951',1788703476668);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'cfc5f0194397efebdfe98f97026907d0676a7ec0cbaa80476ed3aa93a21ba9b0',1788768341579);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'1c1047c38bdc767e53901d035af1c7e181ed06ac139435c87b252d5b84d3d916',1790711821877);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'4eeb00849800f7b8ea573896a7d024891b82ab28fc1ded0139b17f35470af806',1790772955504);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'5bfd2fadea8ae67756db285e7d9ec17ce4d1d3a21e9088bb105d4a255c7910fa',1790845988082);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'03560ae0cb3cc8ff030bcd4fdb2f1a11090401f19bfb99c6133eacb1f06392d8',1790854435376);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'e62269223b9a0206f341e21604a6b388454bcd8864f63ab8ce2d90ebb1d76521',1790946961896);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'c0951197c43d79908e1d065763017f5615d149feb8b10536a45c682a4a2e784d',1790950140243);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'d49c789b2129e75feac27c1b9de4b339f3a07600cb301a41c4a9fbc93f795217',1790951320917);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'70dabc01d006f4af6fc8ff8971b460db73c853fefc7fe9522938528a26114e39',1791070659547);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'5828619be497cf97a2438f064abd13cbb91561582a1f46058d065bc132f481c7',1791071000334);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'eddb61ae567a122806eaeb4c8baabffa61707d24667ff1c1c6f6e2366e5fe7c8',1791071981257);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'9bf8c948c3abead69c382d612b82c9313839ecdf296c6ded17f47ff3c8046f15',1791074146521);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'da2abac372123d1c9f7ea710afd235ded5569e6429080b850c904b88e65696d7',1791106486616);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'f86c3692e1cae512bea94d485c79300c43ec677e954983f81447e6a373972066',1791280941952);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'766e9514033184a60451d89b98ff42d81f6f8f66a24fbbfc31101c2892d8d59d',1791287309200);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'2787507b85023d0aea19f51abba4d64f348e38f4776fb1132e639306be4842f0',1791349868417);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'65b325a0d787c9d65d1e10823d45360387cdd3e579851ac34a15c0c7931e8ed2',1791351995799);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'0c8194d09a5ca02f5adfa95dba9339e22d48b6e923d8d31f4ed76bbd844eda9a',1791372946149);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'4a39efc3b167d14464ffcd0eb37be46455f3966b5dbdc0379993baf3a04a846f',1793213459551);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'3438b6ab5199f0c56bca43fda8165363be56a26ed99ab9c473fa87bad6964da3',1793345256625);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'f18b3fd061b148f1914df88e16588144fcf6b8cda3959e764d34e5cecae6819e',1793359031043);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'d3904a6edb0db500675530ab38cace9f4bbf68c47bb38d66f85510359b9e60f0',1793528204308);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'668f034738daabe5163d80df96afd319a537911bd11f927863cdc062ac0f214f',1793535062449);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'fcaa363c59009083fcb0cb595c9a5054651aa73a8b7edf27630d092b97cdaba6',1793785630020);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'6c25152eaf43b54b3d861092bd838f21f8ef6e143102a1854f4df1b05fa48f09',1793788635197);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'978d9526e4c294e4507a9afd21f7cfd6e5e19b32cf529eeb4b823c606afde7e6',1794234351960);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'7a78fa49f71d30851bb719a17128e497b4514d4eeae968f29fc25c5348629404',1794318259045);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'acbf745b477fb18aa92cc200984dc7115cafb0701c712720c71294c1bf800d1c',1794322007551);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'05dad03b0df02a3982659da701764e1fb99631272daaf1ab51bf44007be0f596',1794336801027);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'e9dc42666b19ae748468f951ca33109cfa182dc46c01ca948bd7eb459c82659a',1794386637006);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'33ffcd28c428b55307d14bc41f4f9008ec20ed60c5a65825d484ddf390f940bf',1794395424057);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'d2af4db4435554adbdd8ebe31bbd4a27a09af7dec4fea45e3fc455f9df7818d3',1794496142703);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'915c8b98eefbaa74521e9e67d8f73e716736a40a1fffb396848835bb2c6bd3bd',1794555233168);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'5b219cf21af6b12a04181ed7a628c15d6eb0e02aa6624d793785abb347ac6536',1794561853726);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'9597dda033eba2049b135e812110720901270fd2c65071fb8cf72f757387723c',1795616794880);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'8b0f51cfaa898fcd4219b4b9ec571a0c2700fcf16b961219ae9daf2ae80997c4',1795619481618);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'aca25fbe4bb5f8a487f6b0ceb081d9e4b0e218ad53274c437d455c03933eecd7',1795622904146);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'5711132b40088437711cd9ce7b31ce99fffe573443801d8967c39e6afda1fca0',1795766418518);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'16359eac47469c17f848fa4e030bc831fabf32daea37f8e4a6b2d108631bc673',1796993003635);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'2007860af1c97a19dd7ef78659e239bac53708a88ea3c1588eaac5d2a0f9f730',1796993004635);
INSERT INTO "__drizzle_migrations" VALUES(NULL,'b9cf09392617929c3adfcb39da8ee486d50864a289467ba862384308554927fe',1797315661573);
CREATE TABLE `locations` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`image_url` text DEFAULT '' NOT NULL,
	`description` text DEFAULT '' NOT NULL,
	`capacity` integer DEFAULT 0 NOT NULL,
	`color` text DEFAULT '' NOT NULL,
	`bookable` integer DEFAULT false NOT NULL,
	`sort_index` integer DEFAULT 0 NOT NULL,
	`area_description` text
, `version` integer DEFAULT 1 NOT NULL);
INSERT INTO "locations" VALUES('loc-main-hall','Main Hall','/locations/loc-main-hall.jpg','Our largest venue, featuring a professional stage with tiered seating. Equipped with full AV including projector and sound system. Ideal for keynotes, panels, and large-audience sessions.',100,'blue',1,1,'Ground floor, East Wing',1);
INSERT INTO "locations" VALUES('loc-room-a','Workshop Room','/locations/loc-room-a.jpg','A bright breakout room with whiteboards and flexible seating. Natural light and a relaxed atmosphere make it well suited for workshops and interactive sessions.',30,'green',1,2,'1st floor, West Wing',1);
INSERT INTO "locations" VALUES('loc-room-b','Garden Terrace','/locations/loc-room-b.jpg','An informal outdoor space with picnic tables overlooking the lake. Perfect for open-space sessions, unconference discussions, and casual networking.',25,'red',1,3,'Outdoor, South Courtyard',1);
INSERT INTO "locations" VALUES('loc-library','Reading Room','/locations/loc-library.jpg','A quiet, book-lined room with a grand skylight and long communal tables. Great for focused breakout sessions or attendees who need a calm space to work between talks.',40,'amber',1,4,'2nd floor, North Wing',1);
INSERT INTO "locations" VALUES('loc-boardroom','Boardroom','/locations/loc-boardroom.jpg','A compact meeting room with a glass-walled conference table and video conferencing setup. Well suited for small-group discussions, interviews, or sponsor meetings.',10,'indigo',1,5,'1st floor, East Wing',1);
INSERT INTO "locations" VALUES('loc-auditorium','Auditorium','/locations/loc-auditorium.jpg','A tiered lecture theatre with fixed seating and a large presentation screen. Best for high-attendance keynotes and formal talks that don''t need audience interaction.',200,'orange',1,6,'Ground floor, West Wing',1);
INSERT INTO "locations" VALUES('loc-courtyard','Courtyard','/locations/loc-courtyard.jpg','A dramatic covered courtyard framed by stone arches, open to the sky above. Works well as a striking gathering point between sessions or a quiet spot to reflect.',50,'sky',1,7,'Ground floor, Central Courtyard',1);
INSERT INTO "locations" VALUES('loc-rooftop','Rooftop Terrace','/locations/loc-rooftop.jpg','An open-air rooftop space with skyline views and casual seating. Ideal for informal chats, evening socials, or breakout conversations away from the main venue.',20,'teal',1,8,'Rooftop, East Wing',1);
CREATE TABLE "days" (
	`id` text PRIMARY KEY NOT NULL,
	`start` text NOT NULL,
	`end` text NOT NULL,
	`start_bookings` text NOT NULL,
	`end_bookings` text NOT NULL,
	`event_id` text NOT NULL, `version` integer DEFAULT 1 NOT NULL,
	FOREIGN KEY (`event_id`) REFERENCES `events`(`id`) ON UPDATE no action ON DELETE cascade
);
INSERT INTO "days" VALUES('dAr7fT3xteecLGk7_HYTh','2027-01-07T08:00:00.000Z','2027-01-07T17:00:00.000Z','2027-01-07T08:00:00.000Z','2027-01-07T16:30:00.000Z','TJSQFpy1wN-9VagRiHCmw',1);
INSERT INTO "days" VALUES('j-tPsI0GlntpKrDur0JEH','2027-01-08T08:00:00.000Z','2027-01-08T17:00:00.000Z','2027-01-08T08:00:00.000Z','2027-01-08T16:30:00.000Z','TJSQFpy1wN-9VagRiHCmw',1);
INSERT INTO "days" VALUES('ixSG34Xtt6kkLLh3S9zCn','2027-01-09T08:00:00.000Z','2027-01-09T17:00:00.000Z','2027-01-09T08:00:00.000Z','2027-01-09T16:30:00.000Z','TJSQFpy1wN-9VagRiHCmw',1);
INSERT INTO "days" VALUES('q9a7Av8dovw4caGBr41MG','2027-01-04T08:00:00.000Z','2027-01-04T17:00:00.000Z','2027-01-04T08:00:00.000Z','2027-01-04T16:30:00.000Z','mr0uNQ8bqaeVzhlPHpsZ7',1);
INSERT INTO "days" VALUES('Dw0p-ddlRzlAIy294zWYp','2027-01-05T08:00:00.000Z','2027-01-05T17:00:00.000Z','2027-01-05T08:00:00.000Z','2027-01-05T16:30:00.000Z','mr0uNQ8bqaeVzhlPHpsZ7',1);
INSERT INTO "days" VALUES('1yieJfuv9YQhdOWmhaJMd','2027-01-06T08:00:00.000Z','2027-01-06T17:00:00.000Z','2027-01-06T08:00:00.000Z','2027-01-06T16:30:00.000Z','mr0uNQ8bqaeVzhlPHpsZ7',1);
INSERT INTO "days" VALUES('VU7xig7sF31bCWvDvLZLc','2026-12-31T08:00:00.000Z','2026-12-31T17:00:00.000Z','2026-12-31T08:00:00.000Z','2026-12-31T16:30:00.000Z','qSMG7pCQ91qQ2VfZblwK7',1);
INSERT INTO "days" VALUES('GPPeeBPvkBQHyGzETJkAr','2027-01-01T08:00:00.000Z','2027-01-01T17:00:00.000Z','2027-01-01T08:00:00.000Z','2027-01-01T16:30:00.000Z','qSMG7pCQ91qQ2VfZblwK7',1);
INSERT INTO "days" VALUES('WDaVL4eFwVym_XtIwVc9Q','2027-01-02T08:00:00.000Z','2027-01-03T02:00:00.000Z','2027-01-02T08:00:00.000Z','2027-01-03T01:30:00.000Z','qSMG7pCQ91qQ2VfZblwK7',1);
CREATE TABLE "event_guests" (
	`event_id` text NOT NULL,
	`guest_id` text NOT NULL,
	PRIMARY KEY(`event_id`, `guest_id`),
	FOREIGN KEY (`event_id`) REFERENCES `events`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`guest_id`) REFERENCES `guests`(`id`) ON UPDATE no action ON DELETE cascade
);
INSERT INTO "event_guests" VALUES('TJSQFpy1wN-9VagRiHCmw','Ibd9CyIgcbBPPYGPI_rgK');
INSERT INTO "event_guests" VALUES('TJSQFpy1wN-9VagRiHCmw','XSPshEZ6ArEdGjiux2KtF');
INSERT INTO "event_guests" VALUES('TJSQFpy1wN-9VagRiHCmw','X_NPDomP_Zslg5iyUJs9m');
INSERT INTO "event_guests" VALUES('TJSQFpy1wN-9VagRiHCmw','BSrY9UEkcxZIE8FBWwE1c');
INSERT INTO "event_guests" VALUES('TJSQFpy1wN-9VagRiHCmw','rHCnnQdlYZb7G9fK1_Lfn');
INSERT INTO "event_guests" VALUES('TJSQFpy1wN-9VagRiHCmw','GYw1V6BkLI2hSYck-tSwT');
INSERT INTO "event_guests" VALUES('TJSQFpy1wN-9VagRiHCmw','-fBX_k5XrRhC34ZkNM75j');
INSERT INTO "event_guests" VALUES('TJSQFpy1wN-9VagRiHCmw','Uhhj8ixIeF9Y_Dz2pGFF8');
INSERT INTO "event_guests" VALUES('TJSQFpy1wN-9VagRiHCmw','_GmKYSIJISF4foTVJSBof');
INSERT INTO "event_guests" VALUES('TJSQFpy1wN-9VagRiHCmw','DoYUtQH20oljgJo5bivaE');
INSERT INTO "event_guests" VALUES('TJSQFpy1wN-9VagRiHCmw','cHBGN_qN-ND2eT0w-AT4O');
INSERT INTO "event_guests" VALUES('TJSQFpy1wN-9VagRiHCmw','n9YyeiaZO8dOXrw0twHet');
INSERT INTO "event_guests" VALUES('TJSQFpy1wN-9VagRiHCmw','8ZvIzaxtqVZ-ZIX3tJvkl');
INSERT INTO "event_guests" VALUES('TJSQFpy1wN-9VagRiHCmw','OLnjNXJ3TDcaT-sgt8YLr');
INSERT INTO "event_guests" VALUES('TJSQFpy1wN-9VagRiHCmw','SYc1V7FYFUVBg1VFbc3VC');
INSERT INTO "event_guests" VALUES('TJSQFpy1wN-9VagRiHCmw','qIQvsRT24_9hQ3BaxOvW9');
INSERT INTO "event_guests" VALUES('TJSQFpy1wN-9VagRiHCmw','HVazLUHSOShv-AIt8bClb');
INSERT INTO "event_guests" VALUES('TJSQFpy1wN-9VagRiHCmw','W0TYmfMm6AvjO6yMwi_WA');
INSERT INTO "event_guests" VALUES('TJSQFpy1wN-9VagRiHCmw','Ck9MB_97Cn6vz7iqrwC0H');
INSERT INTO "event_guests" VALUES('TJSQFpy1wN-9VagRiHCmw','8kxGaBDGIDf182n_zdpjU');
INSERT INTO "event_guests" VALUES('TJSQFpy1wN-9VagRiHCmw','USzb5derH-afYF1aiK5FP');
INSERT INTO "event_guests" VALUES('TJSQFpy1wN-9VagRiHCmw','KJLyTDyiMNjduLdyu_tq3');
INSERT INTO "event_guests" VALUES('TJSQFpy1wN-9VagRiHCmw','KO_gt-EloHeTuSzM8E9f4');
INSERT INTO "event_guests" VALUES('TJSQFpy1wN-9VagRiHCmw','VoniPKunQy6yVD3Is_tWy');
INSERT INTO "event_guests" VALUES('TJSQFpy1wN-9VagRiHCmw','1PfhH4CZsXP0dWT4I8C7l');
INSERT INTO "event_guests" VALUES('TJSQFpy1wN-9VagRiHCmw','cta8BePVC0IMNlQglRtP3');
INSERT INTO "event_guests" VALUES('TJSQFpy1wN-9VagRiHCmw','L5bvB1Clw2aUDkC-1ZW7q');
INSERT INTO "event_guests" VALUES('TJSQFpy1wN-9VagRiHCmw','qwZrVLGY39oRNpaLI_b_W');
INSERT INTO "event_guests" VALUES('TJSQFpy1wN-9VagRiHCmw','yJkqLlnQTJEgN0Ieh3Pdo');
INSERT INTO "event_guests" VALUES('TJSQFpy1wN-9VagRiHCmw','4fGv9zDzPXyQpDe4jQ_70');
INSERT INTO "event_guests" VALUES('TJSQFpy1wN-9VagRiHCmw','BZ23uqNMkLDZ2rK-GsStj');
INSERT INTO "event_guests" VALUES('TJSQFpy1wN-9VagRiHCmw','xzM-HYQWQnnH0w2-UQQc4');
INSERT INTO "event_guests" VALUES('TJSQFpy1wN-9VagRiHCmw','7n9bYYbbKJ086SrolrJqU');
INSERT INTO "event_guests" VALUES('TJSQFpy1wN-9VagRiHCmw','mURayqs3bqWVDMphcHHYE');
INSERT INTO "event_guests" VALUES('TJSQFpy1wN-9VagRiHCmw','KMth5PQ150oKCinadAETH');
INSERT INTO "event_guests" VALUES('TJSQFpy1wN-9VagRiHCmw','KBxUc_Z-L8g-qCQ6dt58Q');
INSERT INTO "event_guests" VALUES('TJSQFpy1wN-9VagRiHCmw','wOarMxmCKkJt5mNNAtULo');
INSERT INTO "event_guests" VALUES('TJSQFpy1wN-9VagRiHCmw','yjUc8mIHHHAPhmuZhFc9g');
INSERT INTO "event_guests" VALUES('TJSQFpy1wN-9VagRiHCmw','BvX0eMk9GexWC0a8pVXXD');
INSERT INTO "event_guests" VALUES('TJSQFpy1wN-9VagRiHCmw','pkFEiBJvjuE-VnVLNDvSF');
INSERT INTO "event_guests" VALUES('TJSQFpy1wN-9VagRiHCmw','qfDYGGsmswRGDZNuxmLds');
INSERT INTO "event_guests" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','Ibd9CyIgcbBPPYGPI_rgK');
INSERT INTO "event_guests" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','XSPshEZ6ArEdGjiux2KtF');
INSERT INTO "event_guests" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','X_NPDomP_Zslg5iyUJs9m');
INSERT INTO "event_guests" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','BSrY9UEkcxZIE8FBWwE1c');
INSERT INTO "event_guests" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','rHCnnQdlYZb7G9fK1_Lfn');
INSERT INTO "event_guests" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','GYw1V6BkLI2hSYck-tSwT');
INSERT INTO "event_guests" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','-fBX_k5XrRhC34ZkNM75j');
INSERT INTO "event_guests" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','Uhhj8ixIeF9Y_Dz2pGFF8');
INSERT INTO "event_guests" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','_GmKYSIJISF4foTVJSBof');
INSERT INTO "event_guests" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','DoYUtQH20oljgJo5bivaE');
INSERT INTO "event_guests" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','cHBGN_qN-ND2eT0w-AT4O');
INSERT INTO "event_guests" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','n9YyeiaZO8dOXrw0twHet');
INSERT INTO "event_guests" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','8ZvIzaxtqVZ-ZIX3tJvkl');
INSERT INTO "event_guests" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','OLnjNXJ3TDcaT-sgt8YLr');
INSERT INTO "event_guests" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','SYc1V7FYFUVBg1VFbc3VC');
INSERT INTO "event_guests" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','qIQvsRT24_9hQ3BaxOvW9');
INSERT INTO "event_guests" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','HVazLUHSOShv-AIt8bClb');
INSERT INTO "event_guests" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','W0TYmfMm6AvjO6yMwi_WA');
INSERT INTO "event_guests" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','Ck9MB_97Cn6vz7iqrwC0H');
INSERT INTO "event_guests" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','8kxGaBDGIDf182n_zdpjU');
INSERT INTO "event_guests" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','USzb5derH-afYF1aiK5FP');
INSERT INTO "event_guests" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','KJLyTDyiMNjduLdyu_tq3');
INSERT INTO "event_guests" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','KO_gt-EloHeTuSzM8E9f4');
INSERT INTO "event_guests" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','VoniPKunQy6yVD3Is_tWy');
INSERT INTO "event_guests" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','1PfhH4CZsXP0dWT4I8C7l');
INSERT INTO "event_guests" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','cta8BePVC0IMNlQglRtP3');
INSERT INTO "event_guests" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','L5bvB1Clw2aUDkC-1ZW7q');
INSERT INTO "event_guests" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','qwZrVLGY39oRNpaLI_b_W');
INSERT INTO "event_guests" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','yJkqLlnQTJEgN0Ieh3Pdo');
INSERT INTO "event_guests" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','4fGv9zDzPXyQpDe4jQ_70');
INSERT INTO "event_guests" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','BZ23uqNMkLDZ2rK-GsStj');
INSERT INTO "event_guests" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','xzM-HYQWQnnH0w2-UQQc4');
INSERT INTO "event_guests" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','7n9bYYbbKJ086SrolrJqU');
INSERT INTO "event_guests" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','mURayqs3bqWVDMphcHHYE');
INSERT INTO "event_guests" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','KMth5PQ150oKCinadAETH');
INSERT INTO "event_guests" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','KBxUc_Z-L8g-qCQ6dt58Q');
INSERT INTO "event_guests" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','wOarMxmCKkJt5mNNAtULo');
INSERT INTO "event_guests" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','yjUc8mIHHHAPhmuZhFc9g');
INSERT INTO "event_guests" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','BvX0eMk9GexWC0a8pVXXD');
INSERT INTO "event_guests" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','pkFEiBJvjuE-VnVLNDvSF');
INSERT INTO "event_guests" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','qfDYGGsmswRGDZNuxmLds');
INSERT INTO "event_guests" VALUES('qSMG7pCQ91qQ2VfZblwK7','Ibd9CyIgcbBPPYGPI_rgK');
INSERT INTO "event_guests" VALUES('qSMG7pCQ91qQ2VfZblwK7','XSPshEZ6ArEdGjiux2KtF');
INSERT INTO "event_guests" VALUES('qSMG7pCQ91qQ2VfZblwK7','X_NPDomP_Zslg5iyUJs9m');
INSERT INTO "event_guests" VALUES('qSMG7pCQ91qQ2VfZblwK7','BSrY9UEkcxZIE8FBWwE1c');
INSERT INTO "event_guests" VALUES('qSMG7pCQ91qQ2VfZblwK7','rHCnnQdlYZb7G9fK1_Lfn');
INSERT INTO "event_guests" VALUES('qSMG7pCQ91qQ2VfZblwK7','GYw1V6BkLI2hSYck-tSwT');
INSERT INTO "event_guests" VALUES('qSMG7pCQ91qQ2VfZblwK7','-fBX_k5XrRhC34ZkNM75j');
INSERT INTO "event_guests" VALUES('qSMG7pCQ91qQ2VfZblwK7','Uhhj8ixIeF9Y_Dz2pGFF8');
INSERT INTO "event_guests" VALUES('qSMG7pCQ91qQ2VfZblwK7','_GmKYSIJISF4foTVJSBof');
INSERT INTO "event_guests" VALUES('qSMG7pCQ91qQ2VfZblwK7','DoYUtQH20oljgJo5bivaE');
INSERT INTO "event_guests" VALUES('qSMG7pCQ91qQ2VfZblwK7','cHBGN_qN-ND2eT0w-AT4O');
INSERT INTO "event_guests" VALUES('qSMG7pCQ91qQ2VfZblwK7','n9YyeiaZO8dOXrw0twHet');
INSERT INTO "event_guests" VALUES('qSMG7pCQ91qQ2VfZblwK7','8ZvIzaxtqVZ-ZIX3tJvkl');
INSERT INTO "event_guests" VALUES('qSMG7pCQ91qQ2VfZblwK7','OLnjNXJ3TDcaT-sgt8YLr');
INSERT INTO "event_guests" VALUES('qSMG7pCQ91qQ2VfZblwK7','SYc1V7FYFUVBg1VFbc3VC');
INSERT INTO "event_guests" VALUES('qSMG7pCQ91qQ2VfZblwK7','qIQvsRT24_9hQ3BaxOvW9');
INSERT INTO "event_guests" VALUES('qSMG7pCQ91qQ2VfZblwK7','HVazLUHSOShv-AIt8bClb');
INSERT INTO "event_guests" VALUES('qSMG7pCQ91qQ2VfZblwK7','W0TYmfMm6AvjO6yMwi_WA');
INSERT INTO "event_guests" VALUES('qSMG7pCQ91qQ2VfZblwK7','Ck9MB_97Cn6vz7iqrwC0H');
INSERT INTO "event_guests" VALUES('qSMG7pCQ91qQ2VfZblwK7','8kxGaBDGIDf182n_zdpjU');
INSERT INTO "event_guests" VALUES('qSMG7pCQ91qQ2VfZblwK7','USzb5derH-afYF1aiK5FP');
INSERT INTO "event_guests" VALUES('qSMG7pCQ91qQ2VfZblwK7','KJLyTDyiMNjduLdyu_tq3');
INSERT INTO "event_guests" VALUES('qSMG7pCQ91qQ2VfZblwK7','KO_gt-EloHeTuSzM8E9f4');
INSERT INTO "event_guests" VALUES('qSMG7pCQ91qQ2VfZblwK7','VoniPKunQy6yVD3Is_tWy');
INSERT INTO "event_guests" VALUES('qSMG7pCQ91qQ2VfZblwK7','1PfhH4CZsXP0dWT4I8C7l');
INSERT INTO "event_guests" VALUES('qSMG7pCQ91qQ2VfZblwK7','cta8BePVC0IMNlQglRtP3');
INSERT INTO "event_guests" VALUES('qSMG7pCQ91qQ2VfZblwK7','L5bvB1Clw2aUDkC-1ZW7q');
INSERT INTO "event_guests" VALUES('qSMG7pCQ91qQ2VfZblwK7','qwZrVLGY39oRNpaLI_b_W');
INSERT INTO "event_guests" VALUES('qSMG7pCQ91qQ2VfZblwK7','yJkqLlnQTJEgN0Ieh3Pdo');
INSERT INTO "event_guests" VALUES('qSMG7pCQ91qQ2VfZblwK7','4fGv9zDzPXyQpDe4jQ_70');
INSERT INTO "event_guests" VALUES('qSMG7pCQ91qQ2VfZblwK7','BZ23uqNMkLDZ2rK-GsStj');
INSERT INTO "event_guests" VALUES('qSMG7pCQ91qQ2VfZblwK7','xzM-HYQWQnnH0w2-UQQc4');
INSERT INTO "event_guests" VALUES('qSMG7pCQ91qQ2VfZblwK7','7n9bYYbbKJ086SrolrJqU');
INSERT INTO "event_guests" VALUES('qSMG7pCQ91qQ2VfZblwK7','mURayqs3bqWVDMphcHHYE');
INSERT INTO "event_guests" VALUES('qSMG7pCQ91qQ2VfZblwK7','KMth5PQ150oKCinadAETH');
INSERT INTO "event_guests" VALUES('qSMG7pCQ91qQ2VfZblwK7','KBxUc_Z-L8g-qCQ6dt58Q');
INSERT INTO "event_guests" VALUES('qSMG7pCQ91qQ2VfZblwK7','wOarMxmCKkJt5mNNAtULo');
INSERT INTO "event_guests" VALUES('qSMG7pCQ91qQ2VfZblwK7','yjUc8mIHHHAPhmuZhFc9g');
INSERT INTO "event_guests" VALUES('qSMG7pCQ91qQ2VfZblwK7','BvX0eMk9GexWC0a8pVXXD');
INSERT INTO "event_guests" VALUES('qSMG7pCQ91qQ2VfZblwK7','pkFEiBJvjuE-VnVLNDvSF');
INSERT INTO "event_guests" VALUES('qSMG7pCQ91qQ2VfZblwK7','qfDYGGsmswRGDZNuxmLds');
CREATE TABLE "event_locations" (
	`event_id` text NOT NULL,
	`location_id` text NOT NULL,
	PRIMARY KEY(`event_id`, `location_id`),
	FOREIGN KEY (`event_id`) REFERENCES `events`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`location_id`) REFERENCES `locations`(`id`) ON UPDATE no action ON DELETE cascade
);
INSERT INTO "event_locations" VALUES('TJSQFpy1wN-9VagRiHCmw','loc-main-hall');
INSERT INTO "event_locations" VALUES('TJSQFpy1wN-9VagRiHCmw','loc-room-a');
INSERT INTO "event_locations" VALUES('TJSQFpy1wN-9VagRiHCmw','loc-room-b');
INSERT INTO "event_locations" VALUES('TJSQFpy1wN-9VagRiHCmw','loc-library');
INSERT INTO "event_locations" VALUES('TJSQFpy1wN-9VagRiHCmw','loc-boardroom');
INSERT INTO "event_locations" VALUES('TJSQFpy1wN-9VagRiHCmw','loc-auditorium');
INSERT INTO "event_locations" VALUES('TJSQFpy1wN-9VagRiHCmw','loc-courtyard');
INSERT INTO "event_locations" VALUES('TJSQFpy1wN-9VagRiHCmw','loc-rooftop');
INSERT INTO "event_locations" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','loc-main-hall');
INSERT INTO "event_locations" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','loc-room-a');
INSERT INTO "event_locations" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','loc-room-b');
INSERT INTO "event_locations" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','loc-library');
INSERT INTO "event_locations" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','loc-boardroom');
INSERT INTO "event_locations" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','loc-auditorium');
INSERT INTO "event_locations" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','loc-courtyard');
INSERT INTO "event_locations" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','loc-rooftop');
INSERT INTO "event_locations" VALUES('qSMG7pCQ91qQ2VfZblwK7','loc-main-hall');
INSERT INTO "event_locations" VALUES('qSMG7pCQ91qQ2VfZblwK7','loc-room-a');
INSERT INTO "event_locations" VALUES('qSMG7pCQ91qQ2VfZblwK7','loc-room-b');
INSERT INTO "event_locations" VALUES('qSMG7pCQ91qQ2VfZblwK7','loc-library');
INSERT INTO "event_locations" VALUES('qSMG7pCQ91qQ2VfZblwK7','loc-boardroom');
INSERT INTO "event_locations" VALUES('qSMG7pCQ91qQ2VfZblwK7','loc-auditorium');
INSERT INTO "event_locations" VALUES('qSMG7pCQ91qQ2VfZblwK7','loc-courtyard');
INSERT INTO "event_locations" VALUES('qSMG7pCQ91qQ2VfZblwK7','loc-rooftop');
CREATE TABLE "proposal_hosts" (
	`proposal_id` text NOT NULL,
	`guest_id` text NOT NULL,
	PRIMARY KEY(`proposal_id`, `guest_id`),
	FOREIGN KEY (`proposal_id`) REFERENCES `session_proposals`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`guest_id`) REFERENCES `guests`(`id`) ON UPDATE no action ON DELETE cascade
);
INSERT INTO "proposal_hosts" VALUES('YulqRQ4IZfXTNgkL88Hwc','Ibd9CyIgcbBPPYGPI_rgK');
INSERT INTO "proposal_hosts" VALUES('YfS9MW8tB66jvxzcQ5otX','X_NPDomP_Zslg5iyUJs9m');
INSERT INTO "proposal_hosts" VALUES('M8KZfZNAIMk5CISZlEzRy','BSrY9UEkcxZIE8FBWwE1c');
INSERT INTO "proposal_hosts" VALUES('rgeRxOZwa3P3a-ksfrEZ1','rHCnnQdlYZb7G9fK1_Lfn');
INSERT INTO "proposal_hosts" VALUES('rgeRxOZwa3P3a-ksfrEZ1','GYw1V6BkLI2hSYck-tSwT');
INSERT INTO "proposal_hosts" VALUES('jzABtIpGyYxpJEW6M0P0i','GYw1V6BkLI2hSYck-tSwT');
INSERT INTO "proposal_hosts" VALUES('jzABtIpGyYxpJEW6M0P0i','-fBX_k5XrRhC34ZkNM75j');
INSERT INTO "proposal_hosts" VALUES('Qv_WBHjvp8z7JezGcZgej','Uhhj8ixIeF9Y_Dz2pGFF8');
INSERT INTO "proposal_hosts" VALUES('t2fJjdT9U0EdxrdOfsrpv','Ibd9CyIgcbBPPYGPI_rgK');
INSERT INTO "proposal_hosts" VALUES('A7u52Ur0LMM0_HKWiGW3B','XSPshEZ6ArEdGjiux2KtF');
INSERT INTO "proposal_hosts" VALUES('hwLITrvPumk7p2dwvHzrA','X_NPDomP_Zslg5iyUJs9m');
INSERT INTO "proposal_hosts" VALUES('ddLCfOWYj5dTw_HPk3F-T','XSPshEZ6ArEdGjiux2KtF');
INSERT INTO "proposal_hosts" VALUES('pt9rvR8msdY_BHlGEajIH','X_NPDomP_Zslg5iyUJs9m');
INSERT INTO "proposal_hosts" VALUES('mWgXezvuh4d4enL2NkIdk','rHCnnQdlYZb7G9fK1_Lfn');
INSERT INTO "proposal_hosts" VALUES('mWgXezvuh4d4enL2NkIdk','GYw1V6BkLI2hSYck-tSwT');
INSERT INTO "proposal_hosts" VALUES('VbP4JWbBiurlq0KLXcfSS','GYw1V6BkLI2hSYck-tSwT');
INSERT INTO "proposal_hosts" VALUES('lqKwRFAZr5EDWHtWwoz8N','-fBX_k5XrRhC34ZkNM75j');
INSERT INTO "proposal_hosts" VALUES('uH-5gsybda2jCnN4g61hK','Uhhj8ixIeF9Y_Dz2pGFF8');
INSERT INTO "proposal_hosts" VALUES('I95fl-z-TWfo2PJHURMQt','_GmKYSIJISF4foTVJSBof');
INSERT INTO "proposal_hosts" VALUES('I95fl-z-TWfo2PJHURMQt','DoYUtQH20oljgJo5bivaE');
INSERT INTO "proposal_hosts" VALUES('fqLA0pRimVBi9SA87BTNx','DoYUtQH20oljgJo5bivaE');
INSERT INTO "proposal_hosts" VALUES('YbHpuNdVQHWUiUktHBtn1','XSPshEZ6ArEdGjiux2KtF');
INSERT INTO "proposal_hosts" VALUES('QcNex-KohD4MWYR7RmCSX','X_NPDomP_Zslg5iyUJs9m');
INSERT INTO "proposal_hosts" VALUES('s6IfFB47HcpEUIrd1xS-u','BSrY9UEkcxZIE8FBWwE1c');
INSERT INTO "proposal_hosts" VALUES('AXtCFN9edaNLVhUCVS8js','X_NPDomP_Zslg5iyUJs9m');
INSERT INTO "proposal_hosts" VALUES('VhR7_sopMPOuHYOeZ5Gve','BSrY9UEkcxZIE8FBWwE1c');
INSERT INTO "proposal_hosts" VALUES('xHCuklJ6VF04SgdSV-Tic','rHCnnQdlYZb7G9fK1_Lfn');
INSERT INTO "proposal_hosts" VALUES('UfZEAxwaCGABP3uSoX02x','KMth5PQ150oKCinadAETH');
INSERT INTO "proposal_hosts" VALUES('USTAU0AESFmFvnSSzJr09','KMth5PQ150oKCinadAETH');
INSERT INTO "proposal_hosts" VALUES('tB3Dm7bNtOvSG8XHLJ4Ii','BSrY9UEkcxZIE8FBWwE1c');
INSERT INTO "proposal_hosts" VALUES('4fLmpvQT88UhOsrRAWS5D','GYw1V6BkLI2hSYck-tSwT');
INSERT INTO "proposal_hosts" VALUES('LJKLD1XNVhH3FAgfRl1cs','USzb5derH-afYF1aiK5FP');
INSERT INTO "proposal_hosts" VALUES('hMGUiisoVi0u8ROgMh7VQ','KBxUc_Z-L8g-qCQ6dt58Q');
INSERT INTO "proposal_hosts" VALUES('1uyucrC3EfRXPaFQ4tpDV','cta8BePVC0IMNlQglRtP3');
INSERT INTO "proposal_hosts" VALUES('tb1yhmlCuIFPd3lqXQp4c','X_NPDomP_Zslg5iyUJs9m');
INSERT INTO "proposal_hosts" VALUES('VJbnMUxmLr_7S3P-wsHM5','8ZvIzaxtqVZ-ZIX3tJvkl');
INSERT INTO "proposal_hosts" VALUES('bC661ktUXlLCq0QZc621U','qIQvsRT24_9hQ3BaxOvW9');
INSERT INTO "proposal_hosts" VALUES('KHycvT0s9i_D_N4RSGkkG','Uhhj8ixIeF9Y_Dz2pGFF8');
INSERT INTO "proposal_hosts" VALUES('A0hMkVz45HY82W3j23WJv','KO_gt-EloHeTuSzM8E9f4');
INSERT INTO "proposal_hosts" VALUES('NEO-hXGvnr9_YtChw0BMp','XSPshEZ6ArEdGjiux2KtF');
INSERT INTO "proposal_hosts" VALUES('NEO-hXGvnr9_YtChw0BMp','mURayqs3bqWVDMphcHHYE');
INSERT INTO "proposal_hosts" VALUES('tzYNZbEJs2T89mFmYDtmU','8kxGaBDGIDf182n_zdpjU');
INSERT INTO "proposal_hosts" VALUES('OmJar4wvwmDV-T8UAolBU','cHBGN_qN-ND2eT0w-AT4O');
INSERT INTO "proposal_hosts" VALUES('w6Y1RxMNOYlJDu94vQ0CI','OLnjNXJ3TDcaT-sgt8YLr');
INSERT INTO "proposal_hosts" VALUES('APGYl-HNkGgfFPbDUiuGE','DoYUtQH20oljgJo5bivaE');
CREATE TABLE "rsvps" (
	`id` text PRIMARY KEY NOT NULL,
	`session_id` text NOT NULL,
	`guest_id` text NOT NULL,
	FOREIGN KEY (`session_id`) REFERENCES `sessions`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`guest_id`) REFERENCES `guests`(`id`) ON UPDATE no action ON DELETE cascade
);
INSERT INTO "rsvps" VALUES('f3vVAXYaJhx44XzXsj7nO','_oEXpSK8WmvrHHtLNmhj5','Ibd9CyIgcbBPPYGPI_rgK');
INSERT INTO "rsvps" VALUES('Z21UcKol7uveBT6Y03FY8','IlqVbIyVPwUhszsalog6s','Ibd9CyIgcbBPPYGPI_rgK');
INSERT INTO "rsvps" VALUES('J2Te38ZrmmnkLxtDJ2kgI','-QsWLrr0NvewYJR1fbvoS','Ibd9CyIgcbBPPYGPI_rgK');
INSERT INTO "rsvps" VALUES('L7Zx-2jUecqDjbBqACJ3g','rlmVJb-5gXg2KnzqaGK19','Ibd9CyIgcbBPPYGPI_rgK');
INSERT INTO "rsvps" VALUES('nMW9h7Tj043BK-G1gD73g','1l03J9APDyk5Ilby4f_eT','Ibd9CyIgcbBPPYGPI_rgK');
INSERT INTO "rsvps" VALUES('pXgKFKbdXIAjwCPn6i24s','pHAglshul5ckHsjgC4QFg','Ibd9CyIgcbBPPYGPI_rgK');
INSERT INTO "rsvps" VALUES('dsnE5pSSaSwffahP4PYoF','Fhw9TS1EbHCVQevrcN9w8','XSPshEZ6ArEdGjiux2KtF');
INSERT INTO "rsvps" VALUES('9wtNTfk-EJe9HC06M1Cdx','uSzijgidpQq7swXIuiY6r','XSPshEZ6ArEdGjiux2KtF');
INSERT INTO "rsvps" VALUES('jS-r3av4kkoTvCzN0i_g1','zGVrmxbjdGtzxDCWtYd2F','XSPshEZ6ArEdGjiux2KtF');
INSERT INTO "rsvps" VALUES('mA3Hgw3Enbn4kuShswhr2','ULwHm9-FpZEOiEZpKdi-r','XSPshEZ6ArEdGjiux2KtF');
INSERT INTO "rsvps" VALUES('WFuTF93ipXGgFQxrQ1TJP','1l03J9APDyk5Ilby4f_eT','XSPshEZ6ArEdGjiux2KtF');
INSERT INTO "rsvps" VALUES('mbBZ9dCNrTBIpw8XfPZ2O','nOPA4NQxslL-gNzkI2EFY','XSPshEZ6ArEdGjiux2KtF');
INSERT INTO "rsvps" VALUES('mKIWj5g-8MtLkLSTUwE7M','-QsWLrr0NvewYJR1fbvoS','X_NPDomP_Zslg5iyUJs9m');
INSERT INTO "rsvps" VALUES('Y1CzQkaEvLT7kWH1tB8U3','MHasdkQRf41KFX2D3rq5Y','X_NPDomP_Zslg5iyUJs9m');
INSERT INTO "rsvps" VALUES('JuiG79N7SQzkIt0oxXKks','9wZFFrbCr5I1_ObblA0eD','X_NPDomP_Zslg5iyUJs9m');
INSERT INTO "rsvps" VALUES('Vddl_F_zSDEeBK0rg0zjV','pHAglshul5ckHsjgC4QFg','X_NPDomP_Zslg5iyUJs9m');
INSERT INTO "rsvps" VALUES('rG-4FfxWB4sn0Xc_PcCSB','-QsWLrr0NvewYJR1fbvoS','BSrY9UEkcxZIE8FBWwE1c');
INSERT INTO "rsvps" VALUES('ZnBIpTZVNWZURkXdWZsL3','zGVrmxbjdGtzxDCWtYd2F','BSrY9UEkcxZIE8FBWwE1c');
INSERT INTO "rsvps" VALUES('jaBaZMqNUCXCnw4dangOU','MHasdkQRf41KFX2D3rq5Y','BSrY9UEkcxZIE8FBWwE1c');
INSERT INTO "rsvps" VALUES('XQSwB63V0QgFPch0YG7_u','en6ST4NWNAx7OF-_bBpJp','BSrY9UEkcxZIE8FBWwE1c');
INSERT INTO "rsvps" VALUES('aimgwq9ehb7swn2LgUJZZ','nOPA4NQxslL-gNzkI2EFY','BSrY9UEkcxZIE8FBWwE1c');
INSERT INTO "rsvps" VALUES('deiSqWNaEJgx-vUbN63tK','_oEXpSK8WmvrHHtLNmhj5','rHCnnQdlYZb7G9fK1_Lfn');
INSERT INTO "rsvps" VALUES('ZKwOF-FV_ez78Y87btG-A','uSzijgidpQq7swXIuiY6r','rHCnnQdlYZb7G9fK1_Lfn');
INSERT INTO "rsvps" VALUES('AlNOH_MqH7uEF-cYtKzmZ','GFQAX0OhZJPLLm1wwL5t1','rHCnnQdlYZb7G9fK1_Lfn');
INSERT INTO "rsvps" VALUES('Tbf4rkdlJ3VnI4dUSTGxi','en6ST4NWNAx7OF-_bBpJp','rHCnnQdlYZb7G9fK1_Lfn');
INSERT INTO "rsvps" VALUES('ercX1h33ddWIMeW_pPJ2a','j7R1a7kLyAckvPof03SAF','rHCnnQdlYZb7G9fK1_Lfn');
INSERT INTO "rsvps" VALUES('9S_h3KddIQNhZAwaS-l6a','_oEXpSK8WmvrHHtLNmhj5','GYw1V6BkLI2hSYck-tSwT');
INSERT INTO "rsvps" VALUES('MqXOQJpxMhcv3K5OyQV76','uSzijgidpQq7swXIuiY6r','GYw1V6BkLI2hSYck-tSwT');
INSERT INTO "rsvps" VALUES('gwefJhQhzWNaoA7XnxaKd','zGVrmxbjdGtzxDCWtYd2F','GYw1V6BkLI2hSYck-tSwT');
INSERT INTO "rsvps" VALUES('DEacIFE0c7wZoiqgPBSOX','MHasdkQRf41KFX2D3rq5Y','GYw1V6BkLI2hSYck-tSwT');
INSERT INTO "rsvps" VALUES('P2akixFgBkdeDmWOYEgeQ','9wZFFrbCr5I1_ObblA0eD','GYw1V6BkLI2hSYck-tSwT');
INSERT INTO "rsvps" VALUES('zdgwPtgpUBkNuNSNiPF_F','Py8vSj1KeHIuzRPUr356X','GYw1V6BkLI2hSYck-tSwT');
INSERT INTO "rsvps" VALUES('eEadXl7UFdPlG5dtX4Qg4','1l03J9APDyk5Ilby4f_eT','GYw1V6BkLI2hSYck-tSwT');
INSERT INTO "rsvps" VALUES('62mUeLW0LiEWdEnjUbNki','nOPA4NQxslL-gNzkI2EFY','GYw1V6BkLI2hSYck-tSwT');
INSERT INTO "rsvps" VALUES('uPcwl_B4KWjDILOn9zCoj','_oEXpSK8WmvrHHtLNmhj5','-fBX_k5XrRhC34ZkNM75j');
INSERT INTO "rsvps" VALUES('glo6Rf-RkXM0DAXyPVfE9','-QsWLrr0NvewYJR1fbvoS','-fBX_k5XrRhC34ZkNM75j');
INSERT INTO "rsvps" VALUES('laN_bW5pxdgj-fuNmy6QV','zGVrmxbjdGtzxDCWtYd2F','-fBX_k5XrRhC34ZkNM75j');
INSERT INTO "rsvps" VALUES('bHH8Pl5UnZzIKrXPjaQtE','Py8vSj1KeHIuzRPUr356X','-fBX_k5XrRhC34ZkNM75j');
INSERT INTO "rsvps" VALUES('2Do44BES3GBws8NaDpoeS','Nqic1yNol0avvd-ldH3Uc','-fBX_k5XrRhC34ZkNM75j');
INSERT INTO "rsvps" VALUES('JMDlnpJaYAPjR05h8frRO','j7R1a7kLyAckvPof03SAF','-fBX_k5XrRhC34ZkNM75j');
INSERT INTO "rsvps" VALUES('mdO11uRdxlvCowOWbPE9z','_oEXpSK8WmvrHHtLNmhj5','Uhhj8ixIeF9Y_Dz2pGFF8');
INSERT INTO "rsvps" VALUES('XuNEGz7QHR_pWMj96RiwF','uSzijgidpQq7swXIuiY6r','Uhhj8ixIeF9Y_Dz2pGFF8');
INSERT INTO "rsvps" VALUES('X5vBY8g8LBcP3G_sMhL3L','GFQAX0OhZJPLLm1wwL5t1','Uhhj8ixIeF9Y_Dz2pGFF8');
INSERT INTO "rsvps" VALUES('oGaBqJHgx4ye_o-tuOu0B','rlmVJb-5gXg2KnzqaGK19','Uhhj8ixIeF9Y_Dz2pGFF8');
INSERT INTO "rsvps" VALUES('cwMElbILlX1hFa8O9OYt6','ila3BRkIaYp3jSauqYXgn','Uhhj8ixIeF9Y_Dz2pGFF8');
INSERT INTO "rsvps" VALUES('7Hstkk1m4x6rdJ09GsmaM','pHAglshul5ckHsjgC4QFg','Uhhj8ixIeF9Y_Dz2pGFF8');
INSERT INTO "rsvps" VALUES('ooT5dd9K2IXaB15FCx3is','Fhw9TS1EbHCVQevrcN9w8','_GmKYSIJISF4foTVJSBof');
INSERT INTO "rsvps" VALUES('26pRtdle4N1ETFxrtaUdL','uSzijgidpQq7swXIuiY6r','_GmKYSIJISF4foTVJSBof');
INSERT INTO "rsvps" VALUES('sT9wmOVYJYDth9_RESVAZ','GFQAX0OhZJPLLm1wwL5t1','_GmKYSIJISF4foTVJSBof');
INSERT INTO "rsvps" VALUES('qPQCpZh8tecmHNUxb5LFF','ULwHm9-FpZEOiEZpKdi-r','_GmKYSIJISF4foTVJSBof');
INSERT INTO "rsvps" VALUES('NyEOnNpL8lmYFGb0Y34Hm','ila3BRkIaYp3jSauqYXgn','_GmKYSIJISF4foTVJSBof');
INSERT INTO "rsvps" VALUES('REoM14oMNnAvfOJyj1ZbX','pHAglshul5ckHsjgC4QFg','_GmKYSIJISF4foTVJSBof');
INSERT INTO "rsvps" VALUES('dVCE19hRJyw9JJrGxSAwN','uSzijgidpQq7swXIuiY6r','DoYUtQH20oljgJo5bivaE');
INSERT INTO "rsvps" VALUES('qV6hD7XD7__bQ_yjGnM9Q','ULwHm9-FpZEOiEZpKdi-r','DoYUtQH20oljgJo5bivaE');
INSERT INTO "rsvps" VALUES('tp6TwP-iAoBpD3WE4JoG4','9wZFFrbCr5I1_ObblA0eD','DoYUtQH20oljgJo5bivaE');
INSERT INTO "rsvps" VALUES('_2D4Z-kaiFD5yUR2sbTWu','1l03J9APDyk5Ilby4f_eT','DoYUtQH20oljgJo5bivaE');
INSERT INTO "rsvps" VALUES('xtZF3LOLGdcG6FAJAE3d5','uSzijgidpQq7swXIuiY6r','cHBGN_qN-ND2eT0w-AT4O');
INSERT INTO "rsvps" VALUES('JwibRqPeyypCOIAdn9GgU','zGVrmxbjdGtzxDCWtYd2F','cHBGN_qN-ND2eT0w-AT4O');
INSERT INTO "rsvps" VALUES('lTtJNfZgwqkYqmTcfINCd','ULwHm9-FpZEOiEZpKdi-r','cHBGN_qN-ND2eT0w-AT4O');
INSERT INTO "rsvps" VALUES('F9SwN5A0uSq57jhjOO8XC','rlmVJb-5gXg2KnzqaGK19','cHBGN_qN-ND2eT0w-AT4O');
INSERT INTO "rsvps" VALUES('21S3zbOaPGVbQBtxf9GUF','ila3BRkIaYp3jSauqYXgn','cHBGN_qN-ND2eT0w-AT4O');
INSERT INTO "rsvps" VALUES('_cWVulZC_pz3U36TqHa4q','Nqic1yNol0avvd-ldH3Uc','cHBGN_qN-ND2eT0w-AT4O');
INSERT INTO "rsvps" VALUES('EevXICGymLQnVPsUHN6T7','nOPA4NQxslL-gNzkI2EFY','cHBGN_qN-ND2eT0w-AT4O');
INSERT INTO "rsvps" VALUES('5C2wi5HTV1imtGh4dSFl7','_oEXpSK8WmvrHHtLNmhj5','n9YyeiaZO8dOXrw0twHet');
INSERT INTO "rsvps" VALUES('vYsxMXOrFnKb7gzMUFxtJ','IlqVbIyVPwUhszsalog6s','n9YyeiaZO8dOXrw0twHet');
INSERT INTO "rsvps" VALUES('wFzAmJCaw6bV-8bU92RD6','MHasdkQRf41KFX2D3rq5Y','n9YyeiaZO8dOXrw0twHet');
INSERT INTO "rsvps" VALUES('7F8kXQlpkGkgoQt5avs0Y','9wZFFrbCr5I1_ObblA0eD','n9YyeiaZO8dOXrw0twHet');
INSERT INTO "rsvps" VALUES('EXoMQpKpcBCFHLwmp0QWU','rlmVJb-5gXg2KnzqaGK19','n9YyeiaZO8dOXrw0twHet');
INSERT INTO "rsvps" VALUES('GqiKy6pd6rte7vDi2OQ3T','j7R1a7kLyAckvPof03SAF','n9YyeiaZO8dOXrw0twHet');
INSERT INTO "rsvps" VALUES('0QKM49GcoFt7u9S9F-SVE','nOPA4NQxslL-gNzkI2EFY','n9YyeiaZO8dOXrw0twHet');
INSERT INTO "rsvps" VALUES('uuVL8817br32pQFlB4fBe','_oEXpSK8WmvrHHtLNmhj5','8ZvIzaxtqVZ-ZIX3tJvkl');
INSERT INTO "rsvps" VALUES('bcTL2Dmw57wmBO3i7VIQH','uSzijgidpQq7swXIuiY6r','8ZvIzaxtqVZ-ZIX3tJvkl');
INSERT INTO "rsvps" VALUES('uDDxzw11GozEMyUUzIBrt','nOPA4NQxslL-gNzkI2EFY','8ZvIzaxtqVZ-ZIX3tJvkl');
INSERT INTO "rsvps" VALUES('du4QF-7lMNCBj8z9fU1I0','_oEXpSK8WmvrHHtLNmhj5','OLnjNXJ3TDcaT-sgt8YLr');
INSERT INTO "rsvps" VALUES('NBxC0rk0ARZjJejQ03Xg9','Nqic1yNol0avvd-ldH3Uc','OLnjNXJ3TDcaT-sgt8YLr');
INSERT INTO "rsvps" VALUES('lYjKVgyslR1x5eaxzvoxQ','pHAglshul5ckHsjgC4QFg','OLnjNXJ3TDcaT-sgt8YLr');
INSERT INTO "rsvps" VALUES('g-tXWZpjlaGYs-SZ859dt','_oEXpSK8WmvrHHtLNmhj5','SYc1V7FYFUVBg1VFbc3VC');
INSERT INTO "rsvps" VALUES('0gXHCWSWyNBJy6gtugkR8','uSzijgidpQq7swXIuiY6r','SYc1V7FYFUVBg1VFbc3VC');
INSERT INTO "rsvps" VALUES('m7dlaYVMQmuVhEgG4a2ah','ULwHm9-FpZEOiEZpKdi-r','SYc1V7FYFUVBg1VFbc3VC');
INSERT INTO "rsvps" VALUES('JKvXG9mYWULahX9eJY_AW','en6ST4NWNAx7OF-_bBpJp','SYc1V7FYFUVBg1VFbc3VC');
INSERT INTO "rsvps" VALUES('ZEqBfBNB3kKfBMisKAjaO','rlmVJb-5gXg2KnzqaGK19','SYc1V7FYFUVBg1VFbc3VC');
INSERT INTO "rsvps" VALUES('SWsZZgK8TKS5pC_81Qz35','nOPA4NQxslL-gNzkI2EFY','SYc1V7FYFUVBg1VFbc3VC');
INSERT INTO "rsvps" VALUES('MCTnhyy-RqOeIQloJ9LIi','9wZFFrbCr5I1_ObblA0eD','qIQvsRT24_9hQ3BaxOvW9');
INSERT INTO "rsvps" VALUES('8lSRGqJFRPKCwendo0Vok','rlmVJb-5gXg2KnzqaGK19','qIQvsRT24_9hQ3BaxOvW9');
INSERT INTO "rsvps" VALUES('Vx_kcZD3W-vhek619JuJR','Nqic1yNol0avvd-ldH3Uc','qIQvsRT24_9hQ3BaxOvW9');
INSERT INTO "rsvps" VALUES('R4nI-liyZrehOY0_5I3W7','j7R1a7kLyAckvPof03SAF','qIQvsRT24_9hQ3BaxOvW9');
INSERT INTO "rsvps" VALUES('o9bWMyLOSHR5ibUP_mi7u','_oEXpSK8WmvrHHtLNmhj5','HVazLUHSOShv-AIt8bClb');
INSERT INTO "rsvps" VALUES('CKFBf7Yd--pW2BbfdbaRM','IlqVbIyVPwUhszsalog6s','HVazLUHSOShv-AIt8bClb');
INSERT INTO "rsvps" VALUES('RYo74v45h0VaIbGQoVDvk','uSzijgidpQq7swXIuiY6r','HVazLUHSOShv-AIt8bClb');
INSERT INTO "rsvps" VALUES('UyUt4TYpwFC_ZIK6S2udv','MHasdkQRf41KFX2D3rq5Y','HVazLUHSOShv-AIt8bClb');
INSERT INTO "rsvps" VALUES('0AaHQmkJVYrcOz8V2vY4e','Py8vSj1KeHIuzRPUr356X','HVazLUHSOShv-AIt8bClb');
INSERT INTO "rsvps" VALUES('XaFiQvlXfSan_8dYdLQGG','j7R1a7kLyAckvPof03SAF','HVazLUHSOShv-AIt8bClb');
INSERT INTO "rsvps" VALUES('hoB4SZY1TuF7bzmhM74v8','nOPA4NQxslL-gNzkI2EFY','HVazLUHSOShv-AIt8bClb');
INSERT INTO "rsvps" VALUES('GXkAaKbGvcbGRxgy0kJG8','_oEXpSK8WmvrHHtLNmhj5','W0TYmfMm6AvjO6yMwi_WA');
INSERT INTO "rsvps" VALUES('vVOC74nHuUKkshfQG9MdS','IlqVbIyVPwUhszsalog6s','W0TYmfMm6AvjO6yMwi_WA');
INSERT INTO "rsvps" VALUES('JCvsg0z761HcCGDLUmhky','ila3BRkIaYp3jSauqYXgn','W0TYmfMm6AvjO6yMwi_WA');
INSERT INTO "rsvps" VALUES('yf1RqlJYowAXTX8VqDTXo','1l03J9APDyk5Ilby4f_eT','W0TYmfMm6AvjO6yMwi_WA');
INSERT INTO "rsvps" VALUES('yUc9sGpCEP6PPKTUxtbKG','_oEXpSK8WmvrHHtLNmhj5','Ck9MB_97Cn6vz7iqrwC0H');
INSERT INTO "rsvps" VALUES('EA-5QkoR--334AvTsAJEQ','IlqVbIyVPwUhszsalog6s','Ck9MB_97Cn6vz7iqrwC0H');
INSERT INTO "rsvps" VALUES('Ni4oz9d20f0gKt21VMZHp','GFQAX0OhZJPLLm1wwL5t1','Ck9MB_97Cn6vz7iqrwC0H');
INSERT INTO "rsvps" VALUES('pwO6OMd-eO4J0piZ8hgaR','9wZFFrbCr5I1_ObblA0eD','Ck9MB_97Cn6vz7iqrwC0H');
INSERT INTO "rsvps" VALUES('3XaM_HVz75nqqmu9ZO4gb','ila3BRkIaYp3jSauqYXgn','Ck9MB_97Cn6vz7iqrwC0H');
INSERT INTO "rsvps" VALUES('5XXPouIB3GJYJWaZOmgvX','Nqic1yNol0avvd-ldH3Uc','Ck9MB_97Cn6vz7iqrwC0H');
INSERT INTO "rsvps" VALUES('nuOPYghS8XUnPyuchbAxz','j7R1a7kLyAckvPof03SAF','Ck9MB_97Cn6vz7iqrwC0H');
INSERT INTO "rsvps" VALUES('rWGazgPGi5kLy2OnFw1KC','IlqVbIyVPwUhszsalog6s','8kxGaBDGIDf182n_zdpjU');
INSERT INTO "rsvps" VALUES('OopS4lBmQqho6Egpak-Fy','-QsWLrr0NvewYJR1fbvoS','8kxGaBDGIDf182n_zdpjU');
INSERT INTO "rsvps" VALUES('fYLautTbJ-uoS8g5d3Zg_','MHasdkQRf41KFX2D3rq5Y','8kxGaBDGIDf182n_zdpjU');
INSERT INTO "rsvps" VALUES('uYKbeerrOvVJn4n5-uAgt','en6ST4NWNAx7OF-_bBpJp','8kxGaBDGIDf182n_zdpjU');
INSERT INTO "rsvps" VALUES('xnJlszcv38Ju-PEP0L2Rf','1l03J9APDyk5Ilby4f_eT','8kxGaBDGIDf182n_zdpjU');
INSERT INTO "rsvps" VALUES('NtWBlzWAQ4E1UQpcCQ9PD','pHAglshul5ckHsjgC4QFg','8kxGaBDGIDf182n_zdpjU');
INSERT INTO "rsvps" VALUES('4WWJ072nTlAJ3Xayi60tC','nOPA4NQxslL-gNzkI2EFY','8kxGaBDGIDf182n_zdpjU');
INSERT INTO "rsvps" VALUES('fPMSsew_HGwj2enIEn6WG','Fhw9TS1EbHCVQevrcN9w8','USzb5derH-afYF1aiK5FP');
INSERT INTO "rsvps" VALUES('gH32ved2ECgmDdSEG2bJ9','MHasdkQRf41KFX2D3rq5Y','USzb5derH-afYF1aiK5FP');
INSERT INTO "rsvps" VALUES('sTvHVf0m4zpTdG3gTTx-f','9wZFFrbCr5I1_ObblA0eD','USzb5derH-afYF1aiK5FP');
INSERT INTO "rsvps" VALUES('RSEMXXb3O1H5lfeQgSrBI','ila3BRkIaYp3jSauqYXgn','USzb5derH-afYF1aiK5FP');
INSERT INTO "rsvps" VALUES('Pi-lz4bXRNGnA9vXnLtgf','Nqic1yNol0avvd-ldH3Uc','USzb5derH-afYF1aiK5FP');
INSERT INTO "rsvps" VALUES('0B4KWVrqHR-yz1GqCxGIU','_oEXpSK8WmvrHHtLNmhj5','KJLyTDyiMNjduLdyu_tq3');
INSERT INTO "rsvps" VALUES('yLTbQOphNVQ9eW-vjlz7_','-QsWLrr0NvewYJR1fbvoS','KJLyTDyiMNjduLdyu_tq3');
INSERT INTO "rsvps" VALUES('CM1bXgzlnbuZ2v2h9h00E','en6ST4NWNAx7OF-_bBpJp','KJLyTDyiMNjduLdyu_tq3');
INSERT INTO "rsvps" VALUES('fgLW-hVnv715FOThbMlXT','Nqic1yNol0avvd-ldH3Uc','KJLyTDyiMNjduLdyu_tq3');
INSERT INTO "rsvps" VALUES('d5hYlXUQIuvFuIsmoCemt','nOPA4NQxslL-gNzkI2EFY','KJLyTDyiMNjduLdyu_tq3');
INSERT INTO "rsvps" VALUES('n2YeLqr4KFNXUhgAVnAqq','IlqVbIyVPwUhszsalog6s','KO_gt-EloHeTuSzM8E9f4');
INSERT INTO "rsvps" VALUES('3I9LDviR9dm1GwPJvWZ3R','uSzijgidpQq7swXIuiY6r','KO_gt-EloHeTuSzM8E9f4');
INSERT INTO "rsvps" VALUES('qVlPKAICUW3_eQQt5qQnw','MHasdkQRf41KFX2D3rq5Y','KO_gt-EloHeTuSzM8E9f4');
INSERT INTO "rsvps" VALUES('3EcgBZCVi8FzFNLBH4rsK','j7R1a7kLyAckvPof03SAF','KO_gt-EloHeTuSzM8E9f4');
INSERT INTO "rsvps" VALUES('fN4J2k0bX2oOqiuP-R3HX','pHAglshul5ckHsjgC4QFg','KO_gt-EloHeTuSzM8E9f4');
INSERT INTO "rsvps" VALUES('MHY6zR9GfFqYqjY8tf3VN','IlqVbIyVPwUhszsalog6s','VoniPKunQy6yVD3Is_tWy');
INSERT INTO "rsvps" VALUES('LWX1Ioym-KfwY6qKEPW1h','-QsWLrr0NvewYJR1fbvoS','VoniPKunQy6yVD3Is_tWy');
INSERT INTO "rsvps" VALUES('HsIxQytSi_Qq6kJQGizBy','GFQAX0OhZJPLLm1wwL5t1','VoniPKunQy6yVD3Is_tWy');
INSERT INTO "rsvps" VALUES('fH9jNHg9JtoOZ07I55Aun','rlmVJb-5gXg2KnzqaGK19','VoniPKunQy6yVD3Is_tWy');
INSERT INTO "rsvps" VALUES('ffuvdIEByoIqwEf1LRtN8','ila3BRkIaYp3jSauqYXgn','VoniPKunQy6yVD3Is_tWy');
INSERT INTO "rsvps" VALUES('N2rlRReL_PZ7YoEFemH69','1l03J9APDyk5Ilby4f_eT','VoniPKunQy6yVD3Is_tWy');
INSERT INTO "rsvps" VALUES('AajW5s-c5NTJLsaEJ9FIr','_oEXpSK8WmvrHHtLNmhj5','1PfhH4CZsXP0dWT4I8C7l');
INSERT INTO "rsvps" VALUES('6RVhn5bDCRtIWYETnjZls','Fhw9TS1EbHCVQevrcN9w8','1PfhH4CZsXP0dWT4I8C7l');
INSERT INTO "rsvps" VALUES('1h76dYdMAURgZ9_lOpcKM','MHasdkQRf41KFX2D3rq5Y','1PfhH4CZsXP0dWT4I8C7l');
INSERT INTO "rsvps" VALUES('usUUMNyeosK5iJJ8pi1gA','j7R1a7kLyAckvPof03SAF','1PfhH4CZsXP0dWT4I8C7l');
INSERT INTO "rsvps" VALUES('sQoxHVCipOG9nMlLIcY-Y','pHAglshul5ckHsjgC4QFg','1PfhH4CZsXP0dWT4I8C7l');
INSERT INTO "rsvps" VALUES('mDGMJT2nZbwYm5D82XyTY','nOPA4NQxslL-gNzkI2EFY','1PfhH4CZsXP0dWT4I8C7l');
INSERT INTO "rsvps" VALUES('NVN7dSe57Fx1-B6Y0ztBc','Fhw9TS1EbHCVQevrcN9w8','cta8BePVC0IMNlQglRtP3');
INSERT INTO "rsvps" VALUES('wjfBOTNSmqNG7D98VMkqW','uSzijgidpQq7swXIuiY6r','cta8BePVC0IMNlQglRtP3');
INSERT INTO "rsvps" VALUES('2UtKOOJ_cAvFk9y9N-3D8','rlmVJb-5gXg2KnzqaGK19','cta8BePVC0IMNlQglRtP3');
INSERT INTO "rsvps" VALUES('CbsqZO9SmVtDbTxFekqhP','ila3BRkIaYp3jSauqYXgn','cta8BePVC0IMNlQglRtP3');
INSERT INTO "rsvps" VALUES('Z8E4wPkagMFY9kzU1JAyU','Nqic1yNol0avvd-ldH3Uc','cta8BePVC0IMNlQglRtP3');
INSERT INTO "rsvps" VALUES('gLkkh2F8J99bOPDI4hiGU','1l03J9APDyk5Ilby4f_eT','cta8BePVC0IMNlQglRtP3');
INSERT INTO "rsvps" VALUES('sFRIEmYAyLFOSStYN_BeT','_oEXpSK8WmvrHHtLNmhj5','L5bvB1Clw2aUDkC-1ZW7q');
INSERT INTO "rsvps" VALUES('BFrMm1VbmSlH8WMsrVNaZ','Fhw9TS1EbHCVQevrcN9w8','L5bvB1Clw2aUDkC-1ZW7q');
INSERT INTO "rsvps" VALUES('Ae9dVnsvfjcd7wsGqcDCv','MHasdkQRf41KFX2D3rq5Y','L5bvB1Clw2aUDkC-1ZW7q');
INSERT INTO "rsvps" VALUES('jlX3OLbzF3QyqCbSQ-hQA','en6ST4NWNAx7OF-_bBpJp','L5bvB1Clw2aUDkC-1ZW7q');
INSERT INTO "rsvps" VALUES('FycB8RY_BUzwJmic1tLxk','MHasdkQRf41KFX2D3rq5Y','qwZrVLGY39oRNpaLI_b_W');
INSERT INTO "rsvps" VALUES('udT6zvQIKKKFslkdmRzpa','rlmVJb-5gXg2KnzqaGK19','qwZrVLGY39oRNpaLI_b_W');
INSERT INTO "rsvps" VALUES('JC-aangv-MfIpBVIGjiwV','j7R1a7kLyAckvPof03SAF','qwZrVLGY39oRNpaLI_b_W');
INSERT INTO "rsvps" VALUES('U7wVgvo-QV7R5Xwf-cbrE','nOPA4NQxslL-gNzkI2EFY','qwZrVLGY39oRNpaLI_b_W');
INSERT INTO "rsvps" VALUES('jR5vV48N9TJpMpMQIco_H','_oEXpSK8WmvrHHtLNmhj5','yJkqLlnQTJEgN0Ieh3Pdo');
INSERT INTO "rsvps" VALUES('RYkdPLC9lym7jyD9W1BSr','MHasdkQRf41KFX2D3rq5Y','yJkqLlnQTJEgN0Ieh3Pdo');
INSERT INTO "rsvps" VALUES('-6zDM1neGMe1ST34Smhxt','en6ST4NWNAx7OF-_bBpJp','yJkqLlnQTJEgN0Ieh3Pdo');
INSERT INTO "rsvps" VALUES('gQVDo9pGbrL7ZVSTMj5pG','Py8vSj1KeHIuzRPUr356X','yJkqLlnQTJEgN0Ieh3Pdo');
INSERT INTO "rsvps" VALUES('IOmfiZDU4D7QRdC7VHhvH','ila3BRkIaYp3jSauqYXgn','yJkqLlnQTJEgN0Ieh3Pdo');
INSERT INTO "rsvps" VALUES('zjjZ0s2YhEJcxI-GCySJ0','pHAglshul5ckHsjgC4QFg','yJkqLlnQTJEgN0Ieh3Pdo');
INSERT INTO "rsvps" VALUES('pmYoL7HF56p6aK6geHML4','_oEXpSK8WmvrHHtLNmhj5','4fGv9zDzPXyQpDe4jQ_70');
INSERT INTO "rsvps" VALUES('OoleIGLY3sLMWHj1n0ozi','Fhw9TS1EbHCVQevrcN9w8','4fGv9zDzPXyQpDe4jQ_70');
INSERT INTO "rsvps" VALUES('uUReLdDyisqwvfSta7xn-','-QsWLrr0NvewYJR1fbvoS','4fGv9zDzPXyQpDe4jQ_70');
INSERT INTO "rsvps" VALUES('lionEkotUcORkN6MX0ZTq','en6ST4NWNAx7OF-_bBpJp','4fGv9zDzPXyQpDe4jQ_70');
INSERT INTO "rsvps" VALUES('AUeg1GCu4t6OibNGhIJIp','uSzijgidpQq7swXIuiY6r','BZ23uqNMkLDZ2rK-GsStj');
INSERT INTO "rsvps" VALUES('sf1jS52Kbr41AYUFtHPwo','zGVrmxbjdGtzxDCWtYd2F','BZ23uqNMkLDZ2rK-GsStj');
INSERT INTO "rsvps" VALUES('RGmm1Pt1d14FLv2aZbgAE','MHasdkQRf41KFX2D3rq5Y','BZ23uqNMkLDZ2rK-GsStj');
INSERT INTO "rsvps" VALUES('6Gz5MoPEA56-fp7MeJZn3','9wZFFrbCr5I1_ObblA0eD','BZ23uqNMkLDZ2rK-GsStj');
INSERT INTO "rsvps" VALUES('EydT4cT8kZmSF1F9L9X8J','nOPA4NQxslL-gNzkI2EFY','BZ23uqNMkLDZ2rK-GsStj');
INSERT INTO "rsvps" VALUES('9weAME6Geu3ZGsmN1FSlY','IlqVbIyVPwUhszsalog6s','xzM-HYQWQnnH0w2-UQQc4');
INSERT INTO "rsvps" VALUES('7u2BKF-7nJ9hS2PXQwgsq','en6ST4NWNAx7OF-_bBpJp','xzM-HYQWQnnH0w2-UQQc4');
INSERT INTO "rsvps" VALUES('CiYB9PbmibuLMLVSH0jfA','ila3BRkIaYp3jSauqYXgn','xzM-HYQWQnnH0w2-UQQc4');
INSERT INTO "rsvps" VALUES('loLARXvLvUhQmNAjaR6gN','_oEXpSK8WmvrHHtLNmhj5','7n9bYYbbKJ086SrolrJqU');
INSERT INTO "rsvps" VALUES('7UVBktafXfGu3ulVnk1bg','uSzijgidpQq7swXIuiY6r','7n9bYYbbKJ086SrolrJqU');
INSERT INTO "rsvps" VALUES('XZ4y8ke7Rb2yl_FHLFw__','9wZFFrbCr5I1_ObblA0eD','7n9bYYbbKJ086SrolrJqU');
INSERT INTO "rsvps" VALUES('VTm-095WmtlSrvMaF8XXE','nOPA4NQxslL-gNzkI2EFY','7n9bYYbbKJ086SrolrJqU');
INSERT INTO "rsvps" VALUES('WZbfEwx_WJubx3upr5T1D','_oEXpSK8WmvrHHtLNmhj5','mURayqs3bqWVDMphcHHYE');
INSERT INTO "rsvps" VALUES('3tlppaz-NTLYOGrQJreve','IlqVbIyVPwUhszsalog6s','mURayqs3bqWVDMphcHHYE');
INSERT INTO "rsvps" VALUES('NyiEya7LbjPtjvBzg1GbA','GFQAX0OhZJPLLm1wwL5t1','mURayqs3bqWVDMphcHHYE');
INSERT INTO "rsvps" VALUES('EZLEsSLVrlva0YMqQn_zk','IlqVbIyVPwUhszsalog6s','KMth5PQ150oKCinadAETH');
INSERT INTO "rsvps" VALUES('vK5XrzbseYcGDhusrnR03','GFQAX0OhZJPLLm1wwL5t1','KMth5PQ150oKCinadAETH');
INSERT INTO "rsvps" VALUES('QzdhkLkGXmet-54V5rXDw','ULwHm9-FpZEOiEZpKdi-r','KMth5PQ150oKCinadAETH');
INSERT INTO "rsvps" VALUES('vauqnNwwHYbrqhxYv2P-W','9wZFFrbCr5I1_ObblA0eD','KMth5PQ150oKCinadAETH');
INSERT INTO "rsvps" VALUES('D2hd-OJv-eMBja8LEp6fS','Py8vSj1KeHIuzRPUr356X','KMth5PQ150oKCinadAETH');
INSERT INTO "rsvps" VALUES('JKi0rxKbYWlD8_l_wKXlA','nOPA4NQxslL-gNzkI2EFY','KMth5PQ150oKCinadAETH');
INSERT INTO "rsvps" VALUES('GKVF2TJUORLsD9rWF4z4A','_oEXpSK8WmvrHHtLNmhj5','KBxUc_Z-L8g-qCQ6dt58Q');
INSERT INTO "rsvps" VALUES('R1NWIkcCxJZyA_vWPwn6X','GFQAX0OhZJPLLm1wwL5t1','KBxUc_Z-L8g-qCQ6dt58Q');
INSERT INTO "rsvps" VALUES('IS0DootX2cnqJXL2z5wV-','9wZFFrbCr5I1_ObblA0eD','KBxUc_Z-L8g-qCQ6dt58Q');
INSERT INTO "rsvps" VALUES('R7J6GxfGNgwoffNLdZYQL','Py8vSj1KeHIuzRPUr356X','KBxUc_Z-L8g-qCQ6dt58Q');
INSERT INTO "rsvps" VALUES('ZDJgzORZu40NtMrug9_k6','ila3BRkIaYp3jSauqYXgn','KBxUc_Z-L8g-qCQ6dt58Q');
INSERT INTO "rsvps" VALUES('ikhoMYvlTOV2xbwgoxZT6','uSzijgidpQq7swXIuiY6r','wOarMxmCKkJt5mNNAtULo');
INSERT INTO "rsvps" VALUES('EPWwvF15Uu-MY8J95Z3V0','MHasdkQRf41KFX2D3rq5Y','wOarMxmCKkJt5mNNAtULo');
INSERT INTO "rsvps" VALUES('jETk3BFFv2HMXPQbR-Ozk','en6ST4NWNAx7OF-_bBpJp','wOarMxmCKkJt5mNNAtULo');
INSERT INTO "rsvps" VALUES('0VPzks6nEvWyLaEuZOBRQ','j7R1a7kLyAckvPof03SAF','wOarMxmCKkJt5mNNAtULo');
INSERT INTO "rsvps" VALUES('YSfQupQkEL2an7rak1nyK','nOPA4NQxslL-gNzkI2EFY','wOarMxmCKkJt5mNNAtULo');
INSERT INTO "rsvps" VALUES('UszYd9xzDl3KSgZPESkzD','IlqVbIyVPwUhszsalog6s','yjUc8mIHHHAPhmuZhFc9g');
INSERT INTO "rsvps" VALUES('5-wWK2LyBYE9wNaHiPykb','-QsWLrr0NvewYJR1fbvoS','yjUc8mIHHHAPhmuZhFc9g');
INSERT INTO "rsvps" VALUES('4N7pOOIN3qO0hGT9pkWjd','GFQAX0OhZJPLLm1wwL5t1','yjUc8mIHHHAPhmuZhFc9g');
INSERT INTO "rsvps" VALUES('Giv4Rry-XPBtD-tBQY9L_','MHasdkQRf41KFX2D3rq5Y','yjUc8mIHHHAPhmuZhFc9g');
INSERT INTO "rsvps" VALUES('-yMVipmiMFDi5U9Vfq4zc','nOPA4NQxslL-gNzkI2EFY','yjUc8mIHHHAPhmuZhFc9g');
INSERT INTO "rsvps" VALUES('xNjI43Aag6H-Ic-yJ4seb','_oEXpSK8WmvrHHtLNmhj5','BvX0eMk9GexWC0a8pVXXD');
INSERT INTO "rsvps" VALUES('OEKcbTgd1KX1VBNS3d1qp','GFQAX0OhZJPLLm1wwL5t1','BvX0eMk9GexWC0a8pVXXD');
INSERT INTO "rsvps" VALUES('wKGy-M3szOsKNAdc3tScW','ULwHm9-FpZEOiEZpKdi-r','BvX0eMk9GexWC0a8pVXXD');
INSERT INTO "rsvps" VALUES('98lpyO40o6rXDLg1wl4K5','j7R1a7kLyAckvPof03SAF','BvX0eMk9GexWC0a8pVXXD');
INSERT INTO "rsvps" VALUES('kVX1I306sEwDzx4tSQl0e','_oEXpSK8WmvrHHtLNmhj5','pkFEiBJvjuE-VnVLNDvSF');
INSERT INTO "rsvps" VALUES('m4Sxv-F_hU3qPLnPdev8H','uSzijgidpQq7swXIuiY6r','pkFEiBJvjuE-VnVLNDvSF');
INSERT INTO "rsvps" VALUES('GwOTJnwKzw9myuO0oiFgR','zGVrmxbjdGtzxDCWtYd2F','pkFEiBJvjuE-VnVLNDvSF');
INSERT INTO "rsvps" VALUES('5Puh1TLGXY0f0Z5cCKHEQ','ULwHm9-FpZEOiEZpKdi-r','pkFEiBJvjuE-VnVLNDvSF');
INSERT INTO "rsvps" VALUES('O-A0Slc1Qj4G5qWPIsHXS','rlmVJb-5gXg2KnzqaGK19','pkFEiBJvjuE-VnVLNDvSF');
INSERT INTO "rsvps" VALUES('FxdBDX-eqg7zZc27D8g3k','ila3BRkIaYp3jSauqYXgn','pkFEiBJvjuE-VnVLNDvSF');
INSERT INTO "rsvps" VALUES('7AQYkpsBThdTVGMQAS2hs','j7R1a7kLyAckvPof03SAF','pkFEiBJvjuE-VnVLNDvSF');
CREATE TABLE "session_hosts" (
	`session_id` text NOT NULL,
	`guest_id` text NOT NULL,
	PRIMARY KEY(`session_id`, `guest_id`),
	FOREIGN KEY (`session_id`) REFERENCES `sessions`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`guest_id`) REFERENCES `guests`(`id`) ON UPDATE no action ON DELETE cascade
);
INSERT INTO "session_hosts" VALUES('YApltS_K_RSESOUwxyvU-','Ibd9CyIgcbBPPYGPI_rgK');
INSERT INTO "session_hosts" VALUES('Vjlz0WIwPIjBV7-Jc0NNx','XSPshEZ6ArEdGjiux2KtF');
INSERT INTO "session_hosts" VALUES('_oEXpSK8WmvrHHtLNmhj5','X_NPDomP_Zslg5iyUJs9m');
INSERT INTO "session_hosts" VALUES('IlqVbIyVPwUhszsalog6s','BSrY9UEkcxZIE8FBWwE1c');
INSERT INTO "session_hosts" VALUES('Fhw9TS1EbHCVQevrcN9w8','GYw1V6BkLI2hSYck-tSwT');
INSERT INTO "session_hosts" VALUES('uSzijgidpQq7swXIuiY6r','USzb5derH-afYF1aiK5FP');
INSERT INTO "session_hosts" VALUES('-QsWLrr0NvewYJR1fbvoS','KBxUc_Z-L8g-qCQ6dt58Q');
INSERT INTO "session_hosts" VALUES('GFQAX0OhZJPLLm1wwL5t1','cta8BePVC0IMNlQglRtP3');
INSERT INTO "session_hosts" VALUES('zGVrmxbjdGtzxDCWtYd2F','X_NPDomP_Zslg5iyUJs9m');
INSERT INTO "session_hosts" VALUES('MHasdkQRf41KFX2D3rq5Y','8ZvIzaxtqVZ-ZIX3tJvkl');
INSERT INTO "session_hosts" VALUES('ULwHm9-FpZEOiEZpKdi-r','qIQvsRT24_9hQ3BaxOvW9');
INSERT INTO "session_hosts" VALUES('en6ST4NWNAx7OF-_bBpJp','Uhhj8ixIeF9Y_Dz2pGFF8');
INSERT INTO "session_hosts" VALUES('9wZFFrbCr5I1_ObblA0eD','KO_gt-EloHeTuSzM8E9f4');
INSERT INTO "session_hosts" VALUES('Py8vSj1KeHIuzRPUr356X','XSPshEZ6ArEdGjiux2KtF');
INSERT INTO "session_hosts" VALUES('Py8vSj1KeHIuzRPUr356X','mURayqs3bqWVDMphcHHYE');
INSERT INTO "session_hosts" VALUES('rlmVJb-5gXg2KnzqaGK19','KJLyTDyiMNjduLdyu_tq3');
INSERT INTO "session_hosts" VALUES('ila3BRkIaYp3jSauqYXgn','X_NPDomP_Zslg5iyUJs9m');
INSERT INTO "session_hosts" VALUES('Nqic1yNol0avvd-ldH3Uc','8kxGaBDGIDf182n_zdpjU');
INSERT INTO "session_hosts" VALUES('j7R1a7kLyAckvPof03SAF','cHBGN_qN-ND2eT0w-AT4O');
INSERT INTO "session_hosts" VALUES('1l03J9APDyk5Ilby4f_eT','OLnjNXJ3TDcaT-sgt8YLr');
INSERT INTO "session_hosts" VALUES('pHAglshul5ckHsjgC4QFg','DoYUtQH20oljgJo5bivaE');
INSERT INTO "session_hosts" VALUES('nOPA4NQxslL-gNzkI2EFY','X_NPDomP_Zslg5iyUJs9m');
CREATE TABLE "session_locations" (
	`session_id` text NOT NULL,
	`location_id` text NOT NULL,
	PRIMARY KEY(`session_id`, `location_id`),
	FOREIGN KEY (`session_id`) REFERENCES `sessions`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`location_id`) REFERENCES `locations`(`id`) ON UPDATE no action ON DELETE cascade
);
INSERT INTO "session_locations" VALUES('YApltS_K_RSESOUwxyvU-','loc-main-hall');
INSERT INTO "session_locations" VALUES('qRYjL2L4r0y-dPW5biEFm','loc-main-hall');
INSERT INTO "session_locations" VALUES('qRYjL2L4r0y-dPW5biEFm','loc-room-a');
INSERT INTO "session_locations" VALUES('qRYjL2L4r0y-dPW5biEFm','loc-room-b');
INSERT INTO "session_locations" VALUES('qRYjL2L4r0y-dPW5biEFm','loc-library');
INSERT INTO "session_locations" VALUES('qRYjL2L4r0y-dPW5biEFm','loc-boardroom');
INSERT INTO "session_locations" VALUES('qRYjL2L4r0y-dPW5biEFm','loc-auditorium');
INSERT INTO "session_locations" VALUES('qRYjL2L4r0y-dPW5biEFm','loc-courtyard');
INSERT INTO "session_locations" VALUES('qRYjL2L4r0y-dPW5biEFm','loc-rooftop');
INSERT INTO "session_locations" VALUES('Lbm-OUGh-Uf1KVZiQmhoF','loc-main-hall');
INSERT INTO "session_locations" VALUES('Lbm-OUGh-Uf1KVZiQmhoF','loc-room-a');
INSERT INTO "session_locations" VALUES('Lbm-OUGh-Uf1KVZiQmhoF','loc-room-b');
INSERT INTO "session_locations" VALUES('Lbm-OUGh-Uf1KVZiQmhoF','loc-library');
INSERT INTO "session_locations" VALUES('Lbm-OUGh-Uf1KVZiQmhoF','loc-boardroom');
INSERT INTO "session_locations" VALUES('Lbm-OUGh-Uf1KVZiQmhoF','loc-auditorium');
INSERT INTO "session_locations" VALUES('Lbm-OUGh-Uf1KVZiQmhoF','loc-courtyard');
INSERT INTO "session_locations" VALUES('Lbm-OUGh-Uf1KVZiQmhoF','loc-rooftop');
INSERT INTO "session_locations" VALUES('CDdT9ykZ-6HlHhqsSBfg5','loc-main-hall');
INSERT INTO "session_locations" VALUES('CDdT9ykZ-6HlHhqsSBfg5','loc-room-a');
INSERT INTO "session_locations" VALUES('CDdT9ykZ-6HlHhqsSBfg5','loc-room-b');
INSERT INTO "session_locations" VALUES('CDdT9ykZ-6HlHhqsSBfg5','loc-library');
INSERT INTO "session_locations" VALUES('CDdT9ykZ-6HlHhqsSBfg5','loc-boardroom');
INSERT INTO "session_locations" VALUES('CDdT9ykZ-6HlHhqsSBfg5','loc-auditorium');
INSERT INTO "session_locations" VALUES('CDdT9ykZ-6HlHhqsSBfg5','loc-courtyard');
INSERT INTO "session_locations" VALUES('CDdT9ykZ-6HlHhqsSBfg5','loc-rooftop');
INSERT INTO "session_locations" VALUES('Vjlz0WIwPIjBV7-Jc0NNx','loc-main-hall');
INSERT INTO "session_locations" VALUES('8xUpy_6g3XwnFw4KGCTAC','loc-main-hall');
INSERT INTO "session_locations" VALUES('8xUpy_6g3XwnFw4KGCTAC','loc-room-a');
INSERT INTO "session_locations" VALUES('8xUpy_6g3XwnFw4KGCTAC','loc-room-b');
INSERT INTO "session_locations" VALUES('8xUpy_6g3XwnFw4KGCTAC','loc-library');
INSERT INTO "session_locations" VALUES('8xUpy_6g3XwnFw4KGCTAC','loc-boardroom');
INSERT INTO "session_locations" VALUES('8xUpy_6g3XwnFw4KGCTAC','loc-auditorium');
INSERT INTO "session_locations" VALUES('8xUpy_6g3XwnFw4KGCTAC','loc-courtyard');
INSERT INTO "session_locations" VALUES('8xUpy_6g3XwnFw4KGCTAC','loc-rooftop');
INSERT INTO "session_locations" VALUES('83q13ynfC75p_qTGo9Bg5','loc-main-hall');
INSERT INTO "session_locations" VALUES('83q13ynfC75p_qTGo9Bg5','loc-room-a');
INSERT INTO "session_locations" VALUES('83q13ynfC75p_qTGo9Bg5','loc-room-b');
INSERT INTO "session_locations" VALUES('83q13ynfC75p_qTGo9Bg5','loc-library');
INSERT INTO "session_locations" VALUES('83q13ynfC75p_qTGo9Bg5','loc-boardroom');
INSERT INTO "session_locations" VALUES('83q13ynfC75p_qTGo9Bg5','loc-auditorium');
INSERT INTO "session_locations" VALUES('83q13ynfC75p_qTGo9Bg5','loc-courtyard');
INSERT INTO "session_locations" VALUES('83q13ynfC75p_qTGo9Bg5','loc-rooftop');
INSERT INTO "session_locations" VALUES('tzDIaKrqPsjJsno81MuKz','loc-main-hall');
INSERT INTO "session_locations" VALUES('tzDIaKrqPsjJsno81MuKz','loc-room-a');
INSERT INTO "session_locations" VALUES('tzDIaKrqPsjJsno81MuKz','loc-room-b');
INSERT INTO "session_locations" VALUES('tzDIaKrqPsjJsno81MuKz','loc-library');
INSERT INTO "session_locations" VALUES('tzDIaKrqPsjJsno81MuKz','loc-boardroom');
INSERT INTO "session_locations" VALUES('tzDIaKrqPsjJsno81MuKz','loc-auditorium');
INSERT INTO "session_locations" VALUES('tzDIaKrqPsjJsno81MuKz','loc-courtyard');
INSERT INTO "session_locations" VALUES('tzDIaKrqPsjJsno81MuKz','loc-rooftop');
INSERT INTO "session_locations" VALUES('_oEXpSK8WmvrHHtLNmhj5','loc-main-hall');
INSERT INTO "session_locations" VALUES('DWjJ61Z0pRekX7mRWx_7C','loc-main-hall');
INSERT INTO "session_locations" VALUES('DWjJ61Z0pRekX7mRWx_7C','loc-room-a');
INSERT INTO "session_locations" VALUES('DWjJ61Z0pRekX7mRWx_7C','loc-room-b');
INSERT INTO "session_locations" VALUES('DWjJ61Z0pRekX7mRWx_7C','loc-library');
INSERT INTO "session_locations" VALUES('DWjJ61Z0pRekX7mRWx_7C','loc-boardroom');
INSERT INTO "session_locations" VALUES('DWjJ61Z0pRekX7mRWx_7C','loc-auditorium');
INSERT INTO "session_locations" VALUES('DWjJ61Z0pRekX7mRWx_7C','loc-courtyard');
INSERT INTO "session_locations" VALUES('DWjJ61Z0pRekX7mRWx_7C','loc-rooftop');
INSERT INTO "session_locations" VALUES('WtcvL2ZgSBRK4L-iWc2OV','loc-main-hall');
INSERT INTO "session_locations" VALUES('WtcvL2ZgSBRK4L-iWc2OV','loc-room-a');
INSERT INTO "session_locations" VALUES('WtcvL2ZgSBRK4L-iWc2OV','loc-room-b');
INSERT INTO "session_locations" VALUES('WtcvL2ZgSBRK4L-iWc2OV','loc-library');
INSERT INTO "session_locations" VALUES('WtcvL2ZgSBRK4L-iWc2OV','loc-boardroom');
INSERT INTO "session_locations" VALUES('WtcvL2ZgSBRK4L-iWc2OV','loc-auditorium');
INSERT INTO "session_locations" VALUES('WtcvL2ZgSBRK4L-iWc2OV','loc-courtyard');
INSERT INTO "session_locations" VALUES('WtcvL2ZgSBRK4L-iWc2OV','loc-rooftop');
INSERT INTO "session_locations" VALUES('ltWVTiRqlofprlc56eDLR','loc-main-hall');
INSERT INTO "session_locations" VALUES('ltWVTiRqlofprlc56eDLR','loc-room-a');
INSERT INTO "session_locations" VALUES('ltWVTiRqlofprlc56eDLR','loc-room-b');
INSERT INTO "session_locations" VALUES('ltWVTiRqlofprlc56eDLR','loc-library');
INSERT INTO "session_locations" VALUES('ltWVTiRqlofprlc56eDLR','loc-boardroom');
INSERT INTO "session_locations" VALUES('ltWVTiRqlofprlc56eDLR','loc-auditorium');
INSERT INTO "session_locations" VALUES('ltWVTiRqlofprlc56eDLR','loc-courtyard');
INSERT INTO "session_locations" VALUES('ltWVTiRqlofprlc56eDLR','loc-rooftop');
INSERT INTO "session_locations" VALUES('IlqVbIyVPwUhszsalog6s','loc-main-hall');
INSERT INTO "session_locations" VALUES('Fhw9TS1EbHCVQevrcN9w8','loc-room-a');
INSERT INTO "session_locations" VALUES('uSzijgidpQq7swXIuiY6r','loc-main-hall');
INSERT INTO "session_locations" VALUES('-QsWLrr0NvewYJR1fbvoS','loc-room-b');
INSERT INTO "session_locations" VALUES('GFQAX0OhZJPLLm1wwL5t1','loc-room-a');
INSERT INTO "session_locations" VALUES('zGVrmxbjdGtzxDCWtYd2F','loc-main-hall');
INSERT INTO "session_locations" VALUES('MHasdkQRf41KFX2D3rq5Y','loc-room-b');
INSERT INTO "session_locations" VALUES('ULwHm9-FpZEOiEZpKdi-r','loc-room-a');
INSERT INTO "session_locations" VALUES('en6ST4NWNAx7OF-_bBpJp','loc-main-hall');
INSERT INTO "session_locations" VALUES('en6ST4NWNAx7OF-_bBpJp','loc-auditorium');
INSERT INTO "session_locations" VALUES('9wZFFrbCr5I1_ObblA0eD','loc-room-b');
INSERT INTO "session_locations" VALUES('Py8vSj1KeHIuzRPUr356X','loc-main-hall');
INSERT INTO "session_locations" VALUES('rlmVJb-5gXg2KnzqaGK19','loc-room-b');
INSERT INTO "session_locations" VALUES('ila3BRkIaYp3jSauqYXgn','loc-main-hall');
INSERT INTO "session_locations" VALUES('ila3BRkIaYp3jSauqYXgn','loc-auditorium');
INSERT INTO "session_locations" VALUES('Nqic1yNol0avvd-ldH3Uc','loc-main-hall');
INSERT INTO "session_locations" VALUES('j7R1a7kLyAckvPof03SAF','loc-room-a');
INSERT INTO "session_locations" VALUES('1l03J9APDyk5Ilby4f_eT','loc-room-b');
INSERT INTO "session_locations" VALUES('pHAglshul5ckHsjgC4QFg','loc-main-hall');
INSERT INTO "session_locations" VALUES('nOPA4NQxslL-gNzkI2EFY','loc-main-hall');
CREATE TABLE "session_proposals" (
	`id` text PRIMARY KEY NOT NULL,
	`event_id` text NOT NULL,
	`title` text NOT NULL,
	`description` text,
	`duration_minutes` integer,
	`created_time` text NOT NULL, `updated_time` text, `cohost_wanted` integer DEFAULT false NOT NULL, `cohost_wanted_note` text, `version` integer DEFAULT 1 NOT NULL,
	FOREIGN KEY (`event_id`) REFERENCES `events`(`id`) ON UPDATE no action ON DELETE cascade
);
INSERT INTO "session_proposals" VALUES('YulqRQ4IZfXTNgkL88Hwc','TJSQFpy1wN-9VagRiHCmw','Building Scalable Web Applications with Modern React','Dive deep into the latest React patterns and best practices for building scalable applications. We''ll cover state management, performance optimization, and modern tooling.',30,'2026-12-17T06:16:43.294Z',NULL,1,'Someone who has run React in production at scale',1);
INSERT INTO "session_proposals" VALUES('1cfglw8PlnkRL6YBRY2BR','TJSQFpy1wN-9VagRiHCmw','The Future of AI: Transforming Industries Through Machine Learning','Artificial Intelligence is reshaping every industry from healthcare to finance. In this comprehensive session, we''ll explore the current state of AI technology, emerging trends, and practical applications that are driving innovation.

## What you''ll learn

We''ll discuss real-world case studies, ethical considerations, and the skills needed to thrive in an AI-driven world. Whether you''re a beginner or experienced professional, you''ll gain valuable insights into how AI can transform your work and industry.

## Topics

- Natural language processing
- Computer vision
- Predictive analytics
- The intersection of AI with blockchain and IoT',NULL,'2026-12-17T06:16:43.294Z',NULL,0,NULL,1);
INSERT INTO "session_proposals" VALUES('YfS9MW8tB66jvxzcQ5otX','TJSQFpy1wN-9VagRiHCmw','Workshop: Hands-on Docker and Kubernetes','A practical workshop on containerization and orchestration. **Bring your laptop** and get ready to deploy!

Prerequisites:

- Docker installed and working (`docker run hello-world`)
- A free container registry account
- Basic command-line comfort',150,'2026-12-17T06:16:43.294Z',NULL,0,NULL,1);
INSERT INTO "session_proposals" VALUES('M8KZfZNAIMk5CISZlEzRy','TJSQFpy1wN-9VagRiHCmw','Design Systems: Creating Consistency at Scale','Learn how to build and maintain design systems that scale across teams and products.',90,'2026-12-17T06:16:43.294Z',NULL,1,'A designer to cover the Figma side',1);
INSERT INTO "session_proposals" VALUES('rgeRxOZwa3P3a-ksfrEZ1','TJSQFpy1wN-9VagRiHCmw','Cybersecurity in the Age of Remote Work: Protecting Your Digital Assets','The shift to remote work has fundamentally changed the cybersecurity landscape. Traditional perimeter-based security models are no longer sufficient when employees access company resources from home networks, coffee shops, and co-working spaces.

## Session outline

This session will provide a comprehensive overview of modern cybersecurity challenges and solutions. We''ll explore **zero-trust architecture**, endpoint protection strategies, and the human element of cybersecurity. Attendees will learn practical techniques for:

- Securing remote work environments
- Implementing multi-factor authentication
- Creating security awareness programs

We''ll also discuss emerging threats like sophisticated phishing attacks, ransomware targeting remote workers, and supply chain vulnerabilities. Real-world examples and case studies will illustrate both successful security implementations and costly breaches, providing actionable insights for organizations of all sizes.',60,'2026-12-17T06:16:43.294Z',NULL,0,NULL,1);
INSERT INTO "session_proposals" VALUES('jzABtIpGyYxpJEW6M0P0i','TJSQFpy1wN-9VagRiHCmw','Microservices Architecture: Lessons from the Trenches','Real-world experiences with microservices: what works, what doesn''t, and when to avoid them entirely.',30,'2026-12-17T06:16:43.294Z',NULL,1,'Anyone with a migration back to a monolith to share',1);
INSERT INTO "session_proposals" VALUES('okbutrxpXjMCOMisdY41Z','TJSQFpy1wN-9VagRiHCmw','Sustainable Software Development: Green Coding Practices','How to reduce the environmental impact of your code through efficient algorithms and sustainable practices.',90,'2026-12-17T06:16:43.294Z',NULL,0,NULL,1);
INSERT INTO "session_proposals" VALUES('Qv_WBHjvp8z7JezGcZgej','TJSQFpy1wN-9VagRiHCmw','Building Inclusive Tech Teams: Beyond Diversity Hiring','Creating truly inclusive environments requires more than diverse hiring. This session explores psychological safety, inclusive leadership, and systemic changes needed for equity in tech.

We''ll examine unconscious bias in technical interviews, the importance of sponsorship vs mentorship, and how to build cultures where everyone can thrive. Participants will leave with concrete strategies for fostering inclusion at every level of their organization.',120,'2026-12-17T06:16:43.294Z',NULL,0,NULL,1);
INSERT INTO "session_proposals" VALUES('t2fJjdT9U0EdxrdOfsrpv','TJSQFpy1wN-9VagRiHCmw','Hackathon Lightning Talks: Community Showcase','A fast-paced session featuring **5-minute lightning talks** from Hackathon attendees. This is your chance to share a quick tip, tool, or technique with the community.

We''ll have 8-10 speakers covering diverse topics chosen by community vote. Past lightning talks have covered everything from productivity hacks to cutting-edge research findings. Whether you''re a first-time speaker or seasoned presenter, lightning talks provide a low-pressure environment to share your expertise.

> Submit your lightning talk proposal during the event — we''ll be accepting submissions right up until the session begins!',30,'2026-12-17T06:16:43.294Z',NULL,0,NULL,1);
INSERT INTO "session_proposals" VALUES('A7u52Ur0LMM0_HKWiGW3B','TJSQFpy1wN-9VagRiHCmw','Networking & Coffee Chat: Connect with Hackathon Peers','An informal networking session designed to help Hackathon attendees connect over coffee and conversation. This isn''t a structured presentation - instead, we''ll facilitate small group discussions around shared interests and challenges.

Whether you''re looking for career advice, collaboration opportunities, or just want to meet like-minded professionals, this session provides a welcoming environment for meaningful connections.',30,'2026-12-17T06:16:43.294Z',NULL,0,NULL,1);
INSERT INTO "session_proposals" VALUES('hwLITrvPumk7p2dwvHzrA','TJSQFpy1wN-9VagRiHCmw','Hackathon Panel: Industry Leaders Share Their Insights','Join us for an engaging panel discussion featuring industry leaders and Hackathon community members. Our panelists will share their perspectives on current trends, future predictions, and career advice.

This interactive session includes audience Q&A, so come prepared with your questions! Topics will be driven by audience interest but typically cover emerging technologies, leadership challenges, and navigating career transitions in tech.',30,'2026-12-17T06:16:43.294Z',NULL,0,NULL,1);
INSERT INTO "session_proposals" VALUES('ddLCfOWYj5dTw_HPk3F-T','mr0uNQ8bqaeVzhlPHpsZ7','Building Scalable Web Applications with Modern React','Dive deep into the latest React patterns and best practices for building scalable applications. We''ll cover state management, performance optimization, and modern tooling.',60,'2026-12-17T06:16:43.294Z',NULL,1,'Someone who has run React in production at scale',1);
INSERT INTO "session_proposals" VALUES('pt9rvR8msdY_BHlGEajIH','mr0uNQ8bqaeVzhlPHpsZ7','The Future of AI: Transforming Industries Through Machine Learning','Artificial Intelligence is reshaping every industry from healthcare to finance. In this comprehensive session, we''ll explore the current state of AI technology, emerging trends, and practical applications that are driving innovation.

## What you''ll learn

We''ll discuss real-world case studies, ethical considerations, and the skills needed to thrive in an AI-driven world. Whether you''re a beginner or experienced professional, you''ll gain valuable insights into how AI can transform your work and industry.

## Topics

- Natural language processing
- Computer vision
- Predictive analytics
- The intersection of AI with blockchain and IoT',150,'2026-12-17T06:16:43.295Z',NULL,0,NULL,1);
INSERT INTO "session_proposals" VALUES('i8Vu7BVooqmkVoakuaffa','mr0uNQ8bqaeVzhlPHpsZ7','Workshop: Hands-on Docker and Kubernetes','A practical workshop on containerization and orchestration. **Bring your laptop** and get ready to deploy!

Prerequisites:

- Docker installed and working (`docker run hello-world`)
- A free container registry account
- Basic command-line comfort',90,'2026-12-17T06:16:43.295Z',NULL,0,NULL,1);
INSERT INTO "session_proposals" VALUES('mWgXezvuh4d4enL2NkIdk','mr0uNQ8bqaeVzhlPHpsZ7','Design Systems: Creating Consistency at Scale','Learn how to build and maintain design systems that scale across teams and products.',60,'2026-12-17T06:16:43.295Z',NULL,1,'A designer to cover the Figma side',1);
INSERT INTO "session_proposals" VALUES('VbP4JWbBiurlq0KLXcfSS','mr0uNQ8bqaeVzhlPHpsZ7','Cybersecurity in the Age of Remote Work: Protecting Your Digital Assets','The shift to remote work has fundamentally changed the cybersecurity landscape. Traditional perimeter-based security models are no longer sufficient when employees access company resources from home networks, coffee shops, and co-working spaces.

## Session outline

This session will provide a comprehensive overview of modern cybersecurity challenges and solutions. We''ll explore **zero-trust architecture**, endpoint protection strategies, and the human element of cybersecurity. Attendees will learn practical techniques for:

- Securing remote work environments
- Implementing multi-factor authentication
- Creating security awareness programs

We''ll also discuss emerging threats like sophisticated phishing attacks, ransomware targeting remote workers, and supply chain vulnerabilities. Real-world examples and case studies will illustrate both successful security implementations and costly breaches, providing actionable insights for organizations of all sizes.',150,'2026-12-17T06:16:43.295Z',NULL,0,NULL,1);
INSERT INTO "session_proposals" VALUES('lqKwRFAZr5EDWHtWwoz8N','mr0uNQ8bqaeVzhlPHpsZ7','Microservices Architecture: Lessons from the Trenches','Real-world experiences with microservices: what works, what doesn''t, and when to avoid them entirely.',30,'2026-12-17T06:16:43.295Z',NULL,1,'Anyone with a migration back to a monolith to share',1);
INSERT INTO "session_proposals" VALUES('uH-5gsybda2jCnN4g61hK','mr0uNQ8bqaeVzhlPHpsZ7','Sustainable Software Development: Green Coding Practices','How to reduce the environmental impact of your code through efficient algorithms and sustainable practices.',90,'2026-12-17T06:16:43.295Z',NULL,0,NULL,1);
INSERT INTO "session_proposals" VALUES('I95fl-z-TWfo2PJHURMQt','mr0uNQ8bqaeVzhlPHpsZ7','Building Inclusive Tech Teams: Beyond Diversity Hiring','Creating truly inclusive environments requires more than diverse hiring. This session explores psychological safety, inclusive leadership, and systemic changes needed for equity in tech.

We''ll examine unconscious bias in technical interviews, the importance of sponsorship vs mentorship, and how to build cultures where everyone can thrive. Participants will leave with concrete strategies for fostering inclusion at every level of their organization.',30,'2026-12-17T06:16:43.295Z',NULL,0,NULL,1);
INSERT INTO "session_proposals" VALUES('fqLA0pRimVBi9SA87BTNx','mr0uNQ8bqaeVzhlPHpsZ7','API Design: RESTful vs GraphQL vs gRPC','A comparative analysis of different API paradigms with practical examples and use cases.',30,'2026-12-17T06:16:43.295Z',NULL,0,NULL,1);
INSERT INTO "session_proposals" VALUES('a1tj_rXpA0l9_zgz4fbe_','mr0uNQ8bqaeVzhlPHpsZ7','The Psychology of User Experience: Understanding Human-Computer Interaction','User experience design is fundamentally about understanding human psychology and behavior. This session delves into cognitive psychology principles that drive effective UX design, including mental models, cognitive load theory, and decision-making processes.

We''ll explore how users actually interact with digital interfaces, common usability heuristics, and the science behind user research methods. Through interactive exercises and real-world examples, attendees will learn to apply psychological principles to create more intuitive and engaging user experiences.

Topics include attention and perception, memory limitations, emotional design, accessibility considerations, and cross-cultural UX patterns. Perfect for designers, developers, and product managers looking to create more human-centered digital products.',30,'2026-12-17T06:16:43.295Z',NULL,0,NULL,1);
INSERT INTO "session_proposals" VALUES('YbHpuNdVQHWUiUktHBtn1','mr0uNQ8bqaeVzhlPHpsZ7','Open Source Summit Lightning Talks: Community Showcase','A fast-paced session featuring **5-minute lightning talks** from Open Source Summit attendees. This is your chance to share a quick tip, tool, or technique with the community.

We''ll have 8-10 speakers covering diverse topics chosen by community vote. Past lightning talks have covered everything from productivity hacks to cutting-edge research findings. Whether you''re a first-time speaker or seasoned presenter, lightning talks provide a low-pressure environment to share your expertise.

> Submit your lightning talk proposal during the event — we''ll be accepting submissions right up until the session begins!',30,'2026-12-17T06:16:43.295Z',NULL,0,NULL,1);
INSERT INTO "session_proposals" VALUES('QcNex-KohD4MWYR7RmCSX','mr0uNQ8bqaeVzhlPHpsZ7','Networking & Coffee Chat: Connect with Open Source Summit Peers','An informal networking session designed to help Open Source Summit attendees connect over coffee and conversation. This isn''t a structured presentation - instead, we''ll facilitate small group discussions around shared interests and challenges.

Whether you''re looking for career advice, collaboration opportunities, or just want to meet like-minded professionals, this session provides a welcoming environment for meaningful connections.',30,'2026-12-17T06:16:43.295Z',NULL,0,NULL,1);
INSERT INTO "session_proposals" VALUES('s6IfFB47HcpEUIrd1xS-u','mr0uNQ8bqaeVzhlPHpsZ7','Open Source Summit Panel: Industry Leaders Share Their Insights','Join us for an engaging panel discussion featuring industry leaders and Open Source Summit community members. Our panelists will share their perspectives on current trends, future predictions, and career advice.

This interactive session includes audience Q&A, so come prepared with your questions! Topics will be driven by audience interest but typically cover emerging technologies, leadership challenges, and navigating career transitions in tech.',30,'2026-12-17T06:16:43.295Z',NULL,0,NULL,1);
INSERT INTO "session_proposals" VALUES('tb1yhmlCuIFPd3lqXQp4c','qSMG7pCQ91qQ2VfZblwK7','Building Scalable Web Applications with Modern React','Dive deep into the latest React patterns and best practices for building scalable applications. We''ll cover state management, performance optimization, and modern tooling.',60,'2026-12-17T06:16:43.295Z',NULL,1,'Someone who has run React in production at scale',1);
INSERT INTO "session_proposals" VALUES('tB3Dm7bNtOvSG8XHLJ4Ii','qSMG7pCQ91qQ2VfZblwK7','The Future of AI: Transforming Industries Through Machine Learning','Artificial Intelligence is reshaping every industry from healthcare to finance. In this comprehensive session, we''ll explore the current state of AI technology, emerging trends, and practical applications that are driving innovation.

## What you''ll learn

We''ll discuss real-world case studies, ethical considerations, and the skills needed to thrive in an AI-driven world. Whether you''re a beginner or experienced professional, you''ll gain valuable insights into how AI can transform your work and industry.

## Topics

- Natural language processing
- Computer vision
- Predictive analytics
- The intersection of AI with blockchain and IoT',60,'2026-12-17T06:16:43.295Z',NULL,0,NULL,1);
INSERT INTO "session_proposals" VALUES('4fLmpvQT88UhOsrRAWS5D','qSMG7pCQ91qQ2VfZblwK7','Workshop: Hands-on Docker and Kubernetes','A practical workshop on containerization and orchestration. **Bring your laptop** and get ready to deploy!

Prerequisites:

- Docker installed and working (`docker run hello-world`)
- A free container registry account
- Basic command-line comfort',90,'2026-12-17T06:16:43.295Z',NULL,0,NULL,1);
INSERT INTO "session_proposals" VALUES('LJKLD1XNVhH3FAgfRl1cs','qSMG7pCQ91qQ2VfZblwK7','Design Systems: Creating Consistency at Scale','Learn how to build and maintain design systems that scale across teams and products.',60,'2026-12-17T06:16:43.295Z',NULL,1,'A designer to cover the Figma side',1);
INSERT INTO "session_proposals" VALUES('APGYl-HNkGgfFPbDUiuGE','qSMG7pCQ91qQ2VfZblwK7','Cybersecurity in the Age of Remote Work: Protecting Your Digital Assets','The shift to remote work has fundamentally changed the cybersecurity landscape. Traditional perimeter-based security models are no longer sufficient when employees access company resources from home networks, coffee shops, and co-working spaces.

## Session outline

This session will provide a comprehensive overview of modern cybersecurity challenges and solutions. We''ll explore **zero-trust architecture**, endpoint protection strategies, and the human element of cybersecurity. Attendees will learn practical techniques for:

- Securing remote work environments
- Implementing multi-factor authentication
- Creating security awareness programs

We''ll also discuss emerging threats like sophisticated phishing attacks, ransomware targeting remote workers, and supply chain vulnerabilities. Real-world examples and case studies will illustrate both successful security implementations and costly breaches, providing actionable insights for organizations of all sizes.',60,'2026-12-17T06:16:43.295Z',NULL,0,NULL,1);
INSERT INTO "session_proposals" VALUES('tzYNZbEJs2T89mFmYDtmU','qSMG7pCQ91qQ2VfZblwK7','Microservices Architecture: Lessons from the Trenches','Real-world experiences with microservices: what works, what doesn''t, and when to avoid them entirely.',60,'2026-12-17T06:16:43.295Z',NULL,1,'Anyone with a migration back to a monolith to share',1);
INSERT INTO "session_proposals" VALUES('A0hMkVz45HY82W3j23WJv','qSMG7pCQ91qQ2VfZblwK7','Sustainable Software Development: Green Coding Practices','How to reduce the environmental impact of your code through efficient algorithms and sustainable practices.',60,'2026-12-17T06:16:43.295Z',NULL,0,NULL,1);
INSERT INTO "session_proposals" VALUES('NEO-hXGvnr9_YtChw0BMp','qSMG7pCQ91qQ2VfZblwK7','Building Inclusive Tech Teams: Beyond Diversity Hiring','Creating truly inclusive environments requires more than diverse hiring. This session explores psychological safety, inclusive leadership, and systemic changes needed for equity in tech.

We''ll examine unconscious bias in technical interviews, the importance of sponsorship vs mentorship, and how to build cultures where everyone can thrive. Participants will leave with concrete strategies for fostering inclusion at every level of their organization.',60,'2026-12-17T06:16:43.295Z',NULL,0,NULL,1);
INSERT INTO "session_proposals" VALUES('1uyucrC3EfRXPaFQ4tpDV','qSMG7pCQ91qQ2VfZblwK7','API Design: RESTful vs GraphQL vs gRPC','A comparative analysis of different API paradigms with practical examples and use cases.',60,'2026-12-17T06:16:43.295Z',NULL,0,NULL,1);
INSERT INTO "session_proposals" VALUES('VJbnMUxmLr_7S3P-wsHM5','qSMG7pCQ91qQ2VfZblwK7','The Psychology of User Experience: Understanding Human-Computer Interaction','User experience design is fundamentally about understanding human psychology and behavior. This session delves into cognitive psychology principles that drive effective UX design, including mental models, cognitive load theory, and decision-making processes.

We''ll explore how users actually interact with digital interfaces, common usability heuristics, and the science behind user research methods. Through interactive exercises and real-world examples, attendees will learn to apply psychological principles to create more intuitive and engaging user experiences.

Topics include attention and perception, memory limitations, emotional design, accessibility considerations, and cross-cultural UX patterns. Perfect for designers, developers, and product managers looking to create more human-centered digital products.',90,'2026-12-17T06:16:43.295Z',NULL,0,NULL,1);
INSERT INTO "session_proposals" VALUES('OmJar4wvwmDV-T8UAolBU','qSMG7pCQ91qQ2VfZblwK7','Blockchain Beyond Cryptocurrency: Practical Applications','Exploring real-world blockchain applications in supply chain, healthcare, and digital identity.',60,'2026-12-17T06:16:43.295Z',NULL,0,NULL,1);
INSERT INTO "session_proposals" VALUES('bC661ktUXlLCq0QZc621U','qSMG7pCQ91qQ2VfZblwK7','Performance Optimization: Making Your Apps Lightning Fast','Techniques for optimizing web and mobile applications for speed and efficiency.',90,'2026-12-17T06:16:43.295Z',NULL,0,NULL,1);
INSERT INTO "session_proposals" VALUES('hMGUiisoVi0u8ROgMh7VQ','qSMG7pCQ91qQ2VfZblwK7','Open Source Sustainability: Funding and Community Building','The open source ecosystem faces sustainability challenges as projects grow in complexity and importance. This session examines successful funding models, from corporate sponsorship to foundation grants to innovative approaches like [GitHub Sponsors](https://github.com/sponsors).

We''ll discuss community building strategies, *maintainer burnout prevention*, and the economic realities of supporting critical infrastructure projects. Case studies will include successful projects that have achieved sustainable funding and community growth.',90,'2026-12-17T06:16:43.295Z',NULL,0,NULL,1);
INSERT INTO "session_proposals" VALUES('w6Y1RxMNOYlJDu94vQ0CI','qSMG7pCQ91qQ2VfZblwK7','DevOps Culture: Breaking Down Silos','How to foster collaboration between development and operations teams for better software delivery.',60,'2026-12-17T06:16:43.295Z',NULL,0,NULL,1);
INSERT INTO "session_proposals" VALUES('KHycvT0s9i_D_N4RSGkkG','qSMG7pCQ91qQ2VfZblwK7','Machine Learning Ethics: Bias, Fairness, and Accountability','As machine learning systems become more prevalent in decision-making processes, ethical considerations become paramount. This session explores algorithmic bias, fairness metrics, and accountability frameworks.

We''ll examine real-world cases where ML systems have perpetuated or amplified societal biases, and discuss practical approaches for building more equitable AI systems. Topics include data bias, model interpretability, fairness-aware machine learning, and the legal and regulatory landscape surrounding AI ethics.',60,'2026-12-17T06:16:43.295Z',NULL,0,NULL,1);
INSERT INTO "session_proposals" VALUES('AXtCFN9edaNLVhUCVS8js','qSMG7pCQ91qQ2VfZblwK7','Web Unconference Lightning Talks: Community Showcase','A fast-paced session featuring **5-minute lightning talks** from Web Unconference attendees. This is your chance to share a quick tip, tool, or technique with the community.

We''ll have 8-10 speakers covering diverse topics chosen by community vote. Past lightning talks have covered everything from productivity hacks to cutting-edge research findings. Whether you''re a first-time speaker or seasoned presenter, lightning talks provide a low-pressure environment to share your expertise.

> Submit your lightning talk proposal during the event — we''ll be accepting submissions right up until the session begins!',30,'2026-12-17T06:16:43.295Z',NULL,0,NULL,1);
INSERT INTO "session_proposals" VALUES('VhR7_sopMPOuHYOeZ5Gve','qSMG7pCQ91qQ2VfZblwK7','Networking & Coffee Chat: Connect with Web Unconference Peers','An informal networking session designed to help Web Unconference attendees connect over coffee and conversation. This isn''t a structured presentation - instead, we''ll facilitate small group discussions around shared interests and challenges.

Whether you''re looking for career advice, collaboration opportunities, or just want to meet like-minded professionals, this session provides a welcoming environment for meaningful connections.',30,'2026-12-17T06:16:43.295Z',NULL,0,NULL,1);
INSERT INTO "session_proposals" VALUES('xHCuklJ6VF04SgdSV-Tic','qSMG7pCQ91qQ2VfZblwK7','Web Unconference Panel: Industry Leaders Share Their Insights','Join us for an engaging panel discussion featuring industry leaders and Web Unconference community members. Our panelists will share their perspectives on current trends, future predictions, and career advice.

This interactive session includes audience Q&A, so come prepared with your questions! Topics will be driven by audience interest but typically cover emerging technologies, leadership challenges, and navigating career transitions in tech.',30,'2026-12-17T06:16:43.295Z',NULL,0,NULL,1);
INSERT INTO "session_proposals" VALUES('UfZEAxwaCGABP3uSoX02x','qSMG7pCQ91qQ2VfZblwK7','Writing Documentation People Actually Read','Most documentation is written once, in a hurry, by whoever shipped the feature. This session is about the opposite: treating docs as a product with readers, a first minute that has to land, and a maintenance cost you plan for.

We''ll look at real examples — a few good, several painfully bad — and pull out what separates them: task-shaped titles, examples before explanations, and the courage to delete a page.

Bring a page you''re unhappy with and we''ll rework it together.',60,'2026-12-17T06:16:43.295Z',NULL,0,NULL,1);
INSERT INTO "session_proposals" VALUES('USTAU0AESFmFvnSSzJr09','qSMG7pCQ91qQ2VfZblwK7','Your First Conference Talk: From Idea to Stage','You have something worth saying and no idea how to turn it into 30 minutes on a stage. Let''s fix that.

We''ll cover finding a topic that''s genuinely yours, writing an abstract that survives a review committee, building slides that support you instead of competing with you, and what to do when your demo dies in front of 200 people (it will, eventually).

Aimed at people who have *never* spoken before. No slides of my own — we work on yours.',90,'2026-12-17T06:16:43.295Z',NULL,0,NULL,1);
INSERT INTO "session_proposals" VALUES('4yLXCAKvq-eCeCakxFHvz','qSMG7pCQ91qQ2VfZblwK7','Ask Me Anything: Migrating a Legacy Monolith','**Looking for someone to host this!**

Several of us are staring down the same problem: a monolith that works, pays the bills, and is slowly becoming impossible to change. We''d love to hear from somebody who has actually come out the other side of a migration — what you''d do again, and what you''d never repeat.

If you''ve lived through one, please add yourself as host. An honest hour of war stories beats a polished talk.',60,'2026-12-17T06:16:43.295Z',NULL,0,NULL,1);
INSERT INTO "session_proposals" VALUES('DlWOX1mwcduc7Coh1Z9K-','qSMG7pCQ91qQ2VfZblwK7','Board Games for People Who Are Tired of Talking','By day three, everyone''s social battery is empty. This is a quiet room with a table, a stack of games, and no agenda.

Nobody has volunteered to bring the games yet — if you''re travelling with something short and easy to teach, add yourself as host and we''ll make it happen.',120,'2026-12-17T06:16:43.295Z',NULL,0,NULL,1);
CREATE TABLE "votes" (
	`id` text PRIMARY KEY NOT NULL,
	`proposal_id` text NOT NULL,
	`guest_id` text NOT NULL,
	`choice` text NOT NULL,
	FOREIGN KEY (`proposal_id`) REFERENCES `session_proposals`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`guest_id`) REFERENCES `guests`(`id`) ON UPDATE no action ON DELETE cascade
);
INSERT INTO "votes" VALUES('F8ohCtyTeuBvibzBh_1HX','ddLCfOWYj5dTw_HPk3F-T','Ibd9CyIgcbBPPYGPI_rgK','maybe');
INSERT INTO "votes" VALUES('UxXlnBJJXVcHWSkm5GMcn','mWgXezvuh4d4enL2NkIdk','Ibd9CyIgcbBPPYGPI_rgK','interested');
INSERT INTO "votes" VALUES('WwmVHUIByZc9VKJSfdouu','lqKwRFAZr5EDWHtWwoz8N','Ibd9CyIgcbBPPYGPI_rgK','maybe');
INSERT INTO "votes" VALUES('spIjmfr8gynguFX3HoxzN','uH-5gsybda2jCnN4g61hK','Ibd9CyIgcbBPPYGPI_rgK','maybe');
INSERT INTO "votes" VALUES('CZipmyWacNTZUrJppagy0','fqLA0pRimVBi9SA87BTNx','Ibd9CyIgcbBPPYGPI_rgK','interested');
INSERT INTO "votes" VALUES('W7IsU_gPMaKFfM9xFXZpz','a1tj_rXpA0l9_zgz4fbe_','Ibd9CyIgcbBPPYGPI_rgK','skip');
INSERT INTO "votes" VALUES('xgW26O6TAEruzwF5Ig43e','pt9rvR8msdY_BHlGEajIH','XSPshEZ6ArEdGjiux2KtF','maybe');
INSERT INTO "votes" VALUES('fjViR72l5m2tgHdGIXipb','mWgXezvuh4d4enL2NkIdk','XSPshEZ6ArEdGjiux2KtF','interested');
INSERT INTO "votes" VALUES('QXVbMpHPBzBIH9D-gASyI','VbP4JWbBiurlq0KLXcfSS','XSPshEZ6ArEdGjiux2KtF','skip');
INSERT INTO "votes" VALUES('CjKzl229k0XC2rmx-cTSw','fqLA0pRimVBi9SA87BTNx','XSPshEZ6ArEdGjiux2KtF','maybe');
INSERT INTO "votes" VALUES('wYip3xp6pVLIC_7yQEDQp','VbP4JWbBiurlq0KLXcfSS','X_NPDomP_Zslg5iyUJs9m','maybe');
INSERT INTO "votes" VALUES('WqXjwdsa_QGYgZqtyo1jU','lqKwRFAZr5EDWHtWwoz8N','X_NPDomP_Zslg5iyUJs9m','maybe');
INSERT INTO "votes" VALUES('Dj4m4CzRXoIk8aWICP4wU','i8Vu7BVooqmkVoakuaffa','BSrY9UEkcxZIE8FBWwE1c','maybe');
INSERT INTO "votes" VALUES('XjrdWj_RPOudqPiVpDj_K','mWgXezvuh4d4enL2NkIdk','BSrY9UEkcxZIE8FBWwE1c','interested');
INSERT INTO "votes" VALUES('9l_ztY8pYrdH2H8dPZ3DO','uH-5gsybda2jCnN4g61hK','BSrY9UEkcxZIE8FBWwE1c','maybe');
INSERT INTO "votes" VALUES('NKOCUVOfX-N45fjlWbOT1','I95fl-z-TWfo2PJHURMQt','BSrY9UEkcxZIE8FBWwE1c','interested');
INSERT INTO "votes" VALUES('53YXXXfQriFRiAy709x_I','fqLA0pRimVBi9SA87BTNx','BSrY9UEkcxZIE8FBWwE1c','skip');
INSERT INTO "votes" VALUES('iymDgnwLy9yiN7zu1N91j','pt9rvR8msdY_BHlGEajIH','rHCnnQdlYZb7G9fK1_Lfn','skip');
INSERT INTO "votes" VALUES('MUyg2uE2OM2UKjtbBkHHT','lqKwRFAZr5EDWHtWwoz8N','rHCnnQdlYZb7G9fK1_Lfn','interested');
INSERT INTO "votes" VALUES('G6qURxdcs37fmvRHtmMeD','ddLCfOWYj5dTw_HPk3F-T','GYw1V6BkLI2hSYck-tSwT','maybe');
INSERT INTO "votes" VALUES('25lMdk5S4SjgBh2RcSVcV','uH-5gsybda2jCnN4g61hK','GYw1V6BkLI2hSYck-tSwT','maybe');
INSERT INTO "votes" VALUES('RbazUAv3O8E4W36AI7Adg','fqLA0pRimVBi9SA87BTNx','GYw1V6BkLI2hSYck-tSwT','skip');
INSERT INTO "votes" VALUES('my7lAMty7JYZM2I-gTJWJ','ddLCfOWYj5dTw_HPk3F-T','-fBX_k5XrRhC34ZkNM75j','skip');
INSERT INTO "votes" VALUES('jYGPcYp4fp4HZoq0txiue','pt9rvR8msdY_BHlGEajIH','-fBX_k5XrRhC34ZkNM75j','skip');
INSERT INTO "votes" VALUES('PbNOOz3ZGNHStnEA3Dwsp','i8Vu7BVooqmkVoakuaffa','-fBX_k5XrRhC34ZkNM75j','skip');
INSERT INTO "votes" VALUES('4ynJzqGwdE5_FTGg0pQY_','mWgXezvuh4d4enL2NkIdk','-fBX_k5XrRhC34ZkNM75j','maybe');
INSERT INTO "votes" VALUES('rFAUy1KeofHFV5hW0SvNO','uH-5gsybda2jCnN4g61hK','-fBX_k5XrRhC34ZkNM75j','maybe');
INSERT INTO "votes" VALUES('XfdYJa26etBTL65Jpiu_7','I95fl-z-TWfo2PJHURMQt','-fBX_k5XrRhC34ZkNM75j','interested');
INSERT INTO "votes" VALUES('eqsvrAK3pf_uUWI5Wzo0f','fqLA0pRimVBi9SA87BTNx','-fBX_k5XrRhC34ZkNM75j','interested');
INSERT INTO "votes" VALUES('-ycY63Z3W-G4hBCTOurhP','a1tj_rXpA0l9_zgz4fbe_','-fBX_k5XrRhC34ZkNM75j','interested');
INSERT INTO "votes" VALUES('63zFEPEuglxiJYURI6G-2','ddLCfOWYj5dTw_HPk3F-T','Uhhj8ixIeF9Y_Dz2pGFF8','interested');
INSERT INTO "votes" VALUES('E1cxzC1FHrtuLD5144Lst','pt9rvR8msdY_BHlGEajIH','Uhhj8ixIeF9Y_Dz2pGFF8','interested');
INSERT INTO "votes" VALUES('Ci6GdXuLHI2VBrB1M3KVn','I95fl-z-TWfo2PJHURMQt','Uhhj8ixIeF9Y_Dz2pGFF8','maybe');
INSERT INTO "votes" VALUES('M3PKGmgNRl1qiItVvgIhC','a1tj_rXpA0l9_zgz4fbe_','Uhhj8ixIeF9Y_Dz2pGFF8','skip');
INSERT INTO "votes" VALUES('3Q52VCCOOkcytd20mlhS8','i8Vu7BVooqmkVoakuaffa','_GmKYSIJISF4foTVJSBof','skip');
INSERT INTO "votes" VALUES('nWk-wMUZgg1T410S-m9nw','lqKwRFAZr5EDWHtWwoz8N','_GmKYSIJISF4foTVJSBof','maybe');
INSERT INTO "votes" VALUES('RK0tWxQjCvl8QjZESGP1d','a1tj_rXpA0l9_zgz4fbe_','_GmKYSIJISF4foTVJSBof','maybe');
INSERT INTO "votes" VALUES('aU1VuARZLej4DM3kcVqiQ','pt9rvR8msdY_BHlGEajIH','DoYUtQH20oljgJo5bivaE','maybe');
INSERT INTO "votes" VALUES('0OlS0uQTbSprdGS6DNaPB','i8Vu7BVooqmkVoakuaffa','DoYUtQH20oljgJo5bivaE','interested');
INSERT INTO "votes" VALUES('9mR0EE2dOeUV9DIqgP3LT','mWgXezvuh4d4enL2NkIdk','DoYUtQH20oljgJo5bivaE','interested');
INSERT INTO "votes" VALUES('o7Ot0CnJ2XWNN2ECTHLSG','VbP4JWbBiurlq0KLXcfSS','DoYUtQH20oljgJo5bivaE','skip');
INSERT INTO "votes" VALUES('P7VV8Ewk2Y9H7glHLTKzz','a1tj_rXpA0l9_zgz4fbe_','DoYUtQH20oljgJo5bivaE','skip');
INSERT INTO "votes" VALUES('NGkV4en-Yt2o-7fZdecvq','I95fl-z-TWfo2PJHURMQt','cHBGN_qN-ND2eT0w-AT4O','maybe');
INSERT INTO "votes" VALUES('n7HICV8hDKFHqLlnPdgGA','fqLA0pRimVBi9SA87BTNx','cHBGN_qN-ND2eT0w-AT4O','maybe');
INSERT INTO "votes" VALUES('K3iajCO7NjUFKyn5DzOW6','a1tj_rXpA0l9_zgz4fbe_','cHBGN_qN-ND2eT0w-AT4O','interested');
INSERT INTO "votes" VALUES('-dQUj9RxJolOQyXmFXArj','ddLCfOWYj5dTw_HPk3F-T','n9YyeiaZO8dOXrw0twHet','skip');
INSERT INTO "votes" VALUES('vs14ULZNm04hH9Gp1l6jL','pt9rvR8msdY_BHlGEajIH','n9YyeiaZO8dOXrw0twHet','skip');
INSERT INTO "votes" VALUES('fj0w9qfM0emqUXhGcHenh','mWgXezvuh4d4enL2NkIdk','n9YyeiaZO8dOXrw0twHet','skip');
INSERT INTO "votes" VALUES('b8-t_QTtkVc_fkpM9TW84','VbP4JWbBiurlq0KLXcfSS','n9YyeiaZO8dOXrw0twHet','interested');
INSERT INTO "votes" VALUES('QLbpv0kxgcKM1_HDgwuA4','lqKwRFAZr5EDWHtWwoz8N','n9YyeiaZO8dOXrw0twHet','maybe');
INSERT INTO "votes" VALUES('DLCvoxFFnTcTaQKC7GTvi','uH-5gsybda2jCnN4g61hK','n9YyeiaZO8dOXrw0twHet','interested');
INSERT INTO "votes" VALUES('YrVEjyNP-LcdqM74fV34n','i8Vu7BVooqmkVoakuaffa','8ZvIzaxtqVZ-ZIX3tJvkl','maybe');
INSERT INTO "votes" VALUES('f7oW2L8aarFShrKdfHLth','mWgXezvuh4d4enL2NkIdk','8ZvIzaxtqVZ-ZIX3tJvkl','skip');
INSERT INTO "votes" VALUES('-2Ma9O5PHqT_TsQtJsbHj','VbP4JWbBiurlq0KLXcfSS','8ZvIzaxtqVZ-ZIX3tJvkl','interested');
INSERT INTO "votes" VALUES('_u_n-I3QUM8uHU1CSk720','lqKwRFAZr5EDWHtWwoz8N','8ZvIzaxtqVZ-ZIX3tJvkl','interested');
INSERT INTO "votes" VALUES('D4GIPBhmBkqbFAjMHqSuk','fqLA0pRimVBi9SA87BTNx','OLnjNXJ3TDcaT-sgt8YLr','interested');
INSERT INTO "votes" VALUES('RW0xlAgp1-AQxbPrYJ0Tv','pt9rvR8msdY_BHlGEajIH','SYc1V7FYFUVBg1VFbc3VC','maybe');
INSERT INTO "votes" VALUES('Y0ddmJ-AMoJacNaxNJYh7','mWgXezvuh4d4enL2NkIdk','SYc1V7FYFUVBg1VFbc3VC','interested');
INSERT INTO "votes" VALUES('IoIOAktbTV-2yq-VL7aK-','lqKwRFAZr5EDWHtWwoz8N','SYc1V7FYFUVBg1VFbc3VC','maybe');
INSERT INTO "votes" VALUES('j_LkYety66TQPXUhLBVrO','uH-5gsybda2jCnN4g61hK','SYc1V7FYFUVBg1VFbc3VC','interested');
INSERT INTO "votes" VALUES('Dcby4welfmOcS7fO1dj5M','fqLA0pRimVBi9SA87BTNx','SYc1V7FYFUVBg1VFbc3VC','maybe');
INSERT INTO "votes" VALUES('tFWeGF9Tt1tETl3-NkXMF','a1tj_rXpA0l9_zgz4fbe_','SYc1V7FYFUVBg1VFbc3VC','interested');
INSERT INTO "votes" VALUES('dOUDIV2VjXh-ahHbhfH1J','i8Vu7BVooqmkVoakuaffa','qIQvsRT24_9hQ3BaxOvW9','skip');
INSERT INTO "votes" VALUES('tESnMW_uVNae4L8ge4FCA','mWgXezvuh4d4enL2NkIdk','qIQvsRT24_9hQ3BaxOvW9','interested');
INSERT INTO "votes" VALUES('04i0OaDESFfVTri-i4rKv','lqKwRFAZr5EDWHtWwoz8N','qIQvsRT24_9hQ3BaxOvW9','interested');
INSERT INTO "votes" VALUES('6qMkTqd2RJaucOLER7gl0','uH-5gsybda2jCnN4g61hK','qIQvsRT24_9hQ3BaxOvW9','maybe');
INSERT INTO "votes" VALUES('CR3ZuG36NeogHUgPvutcR','I95fl-z-TWfo2PJHURMQt','qIQvsRT24_9hQ3BaxOvW9','interested');
INSERT INTO "votes" VALUES('cyu32aIO-xhT_xVqyo0eq','fqLA0pRimVBi9SA87BTNx','qIQvsRT24_9hQ3BaxOvW9','interested');
INSERT INTO "votes" VALUES('qOOuabPMXH0YnTmFD85i3','pt9rvR8msdY_BHlGEajIH','HVazLUHSOShv-AIt8bClb','skip');
INSERT INTO "votes" VALUES('PIBp-TTzNicCzhatSgR3R','i8Vu7BVooqmkVoakuaffa','HVazLUHSOShv-AIt8bClb','interested');
INSERT INTO "votes" VALUES('W6PxIbi6bI-Eoav4AZDaX','mWgXezvuh4d4enL2NkIdk','HVazLUHSOShv-AIt8bClb','skip');
INSERT INTO "votes" VALUES('H-cP1MWthd6_W2ygIk31P','uH-5gsybda2jCnN4g61hK','HVazLUHSOShv-AIt8bClb','maybe');
INSERT INTO "votes" VALUES('xtYKyf3OTiK-majYtVFaA','fqLA0pRimVBi9SA87BTNx','HVazLUHSOShv-AIt8bClb','interested');
INSERT INTO "votes" VALUES('lv409FN8HQVbFpL0xTxI3','a1tj_rXpA0l9_zgz4fbe_','HVazLUHSOShv-AIt8bClb','interested');
INSERT INTO "votes" VALUES('0mk_qVy8ekJ2wAKlvwmiQ','ddLCfOWYj5dTw_HPk3F-T','W0TYmfMm6AvjO6yMwi_WA','interested');
INSERT INTO "votes" VALUES('1xQTRp72Y-_6BCQhiVIT0','pt9rvR8msdY_BHlGEajIH','W0TYmfMm6AvjO6yMwi_WA','interested');
INSERT INTO "votes" VALUES('9RVXNks5UJz0qJoamVs5i','I95fl-z-TWfo2PJHURMQt','W0TYmfMm6AvjO6yMwi_WA','maybe');
INSERT INTO "votes" VALUES('kZfeus3URUJ8rsM4IANma','fqLA0pRimVBi9SA87BTNx','W0TYmfMm6AvjO6yMwi_WA','maybe');
INSERT INTO "votes" VALUES('lbTAc8eBjz1DgienyPQur','ddLCfOWYj5dTw_HPk3F-T','Ck9MB_97Cn6vz7iqrwC0H','interested');
INSERT INTO "votes" VALUES('pwRi37cki9p6qbHNC53kN','pt9rvR8msdY_BHlGEajIH','Ck9MB_97Cn6vz7iqrwC0H','interested');
INSERT INTO "votes" VALUES('rzQ7Uyz4Fg79JFUGeG-gS','i8Vu7BVooqmkVoakuaffa','Ck9MB_97Cn6vz7iqrwC0H','skip');
INSERT INTO "votes" VALUES('WUiHXBOvRZRsxhQe0D3u4','lqKwRFAZr5EDWHtWwoz8N','Ck9MB_97Cn6vz7iqrwC0H','maybe');
INSERT INTO "votes" VALUES('C0wXYPPgQDihe15U_UGHS','fqLA0pRimVBi9SA87BTNx','Ck9MB_97Cn6vz7iqrwC0H','skip');
INSERT INTO "votes" VALUES('YTqJH8__fqXv0lTwYbB3k','a1tj_rXpA0l9_zgz4fbe_','Ck9MB_97Cn6vz7iqrwC0H','interested');
INSERT INTO "votes" VALUES('apfnOt4M76EtOYyhu_fw2','ddLCfOWYj5dTw_HPk3F-T','8kxGaBDGIDf182n_zdpjU','maybe');
INSERT INTO "votes" VALUES('hvG3x22qUmwRleoSFIM6y','lqKwRFAZr5EDWHtWwoz8N','8kxGaBDGIDf182n_zdpjU','maybe');
INSERT INTO "votes" VALUES('Oj7RCi7Ndalp-GVI_v6-z','uH-5gsybda2jCnN4g61hK','8kxGaBDGIDf182n_zdpjU','interested');
INSERT INTO "votes" VALUES('WQKBnBsyJoYDK_TM5NO-G','I95fl-z-TWfo2PJHURMQt','8kxGaBDGIDf182n_zdpjU','interested');
INSERT INTO "votes" VALUES('siFJCvm95rSMKiaNhYTJ2','a1tj_rXpA0l9_zgz4fbe_','8kxGaBDGIDf182n_zdpjU','interested');
INSERT INTO "votes" VALUES('4sqQmBjSBei_gYAZ9WoR6','mWgXezvuh4d4enL2NkIdk','USzb5derH-afYF1aiK5FP','skip');
INSERT INTO "votes" VALUES('uOArwBtbhztqzz2zJwxRd','VbP4JWbBiurlq0KLXcfSS','USzb5derH-afYF1aiK5FP','interested');
INSERT INTO "votes" VALUES('VIK7BdZR9t4npmGJI7ttP','uH-5gsybda2jCnN4g61hK','USzb5derH-afYF1aiK5FP','maybe');
INSERT INTO "votes" VALUES('MnfAtymayQPMlg-mBrmQb','I95fl-z-TWfo2PJHURMQt','USzb5derH-afYF1aiK5FP','maybe');
INSERT INTO "votes" VALUES('SEspv6U-8ErazDwRV78U9','ddLCfOWYj5dTw_HPk3F-T','KJLyTDyiMNjduLdyu_tq3','maybe');
INSERT INTO "votes" VALUES('R0CYQ96kUS0gQSpuj9EAV','uH-5gsybda2jCnN4g61hK','KJLyTDyiMNjduLdyu_tq3','interested');
INSERT INTO "votes" VALUES('pRpqAsHF36fCekMNKs3pL','fqLA0pRimVBi9SA87BTNx','KJLyTDyiMNjduLdyu_tq3','interested');
INSERT INTO "votes" VALUES('qj9lYAkAmsSy2_smppiHd','a1tj_rXpA0l9_zgz4fbe_','KJLyTDyiMNjduLdyu_tq3','skip');
INSERT INTO "votes" VALUES('EbgIYDAOaqiqIFldcZmmR','ddLCfOWYj5dTw_HPk3F-T','KO_gt-EloHeTuSzM8E9f4','interested');
INSERT INTO "votes" VALUES('MWCuDJwMaEmqBMXKxU_XB','i8Vu7BVooqmkVoakuaffa','KO_gt-EloHeTuSzM8E9f4','maybe');
INSERT INTO "votes" VALUES('DIf1AAf49gtGrWbA5f8PQ','lqKwRFAZr5EDWHtWwoz8N','KO_gt-EloHeTuSzM8E9f4','interested');
INSERT INTO "votes" VALUES('AseU17W4ubl8tc38Erntd','a1tj_rXpA0l9_zgz4fbe_','KO_gt-EloHeTuSzM8E9f4','skip');
INSERT INTO "votes" VALUES('Rw6IXXPGchO6HO7QlQPXv','lqKwRFAZr5EDWHtWwoz8N','VoniPKunQy6yVD3Is_tWy','skip');
INSERT INTO "votes" VALUES('q5lUHRO9TQM7Q12xKu9v7','fqLA0pRimVBi9SA87BTNx','VoniPKunQy6yVD3Is_tWy','interested');
INSERT INTO "votes" VALUES('FAt6ZH3cHXLC3-s9A8quv','a1tj_rXpA0l9_zgz4fbe_','VoniPKunQy6yVD3Is_tWy','maybe');
INSERT INTO "votes" VALUES('na4yB0ygjwOMt8ODKRuWR','ddLCfOWYj5dTw_HPk3F-T','1PfhH4CZsXP0dWT4I8C7l','maybe');
INSERT INTO "votes" VALUES('MapK19ALD6eDt0_sqRzHa','pt9rvR8msdY_BHlGEajIH','1PfhH4CZsXP0dWT4I8C7l','interested');
INSERT INTO "votes" VALUES('Ym5JwxHQRwUpnqmLqoOnj','lqKwRFAZr5EDWHtWwoz8N','1PfhH4CZsXP0dWT4I8C7l','interested');
INSERT INTO "votes" VALUES('WiVDggk2Lgpram30AP-tw','uH-5gsybda2jCnN4g61hK','1PfhH4CZsXP0dWT4I8C7l','interested');
INSERT INTO "votes" VALUES('2_-ANfUzaCkl9avjq9t0C','I95fl-z-TWfo2PJHURMQt','1PfhH4CZsXP0dWT4I8C7l','interested');
INSERT INTO "votes" VALUES('ulNsZCIrIdVkvqEHy_tpL','fqLA0pRimVBi9SA87BTNx','1PfhH4CZsXP0dWT4I8C7l','maybe');
INSERT INTO "votes" VALUES('kNZw_CL5-VF2jGHNYec9o','ddLCfOWYj5dTw_HPk3F-T','cta8BePVC0IMNlQglRtP3','maybe');
INSERT INTO "votes" VALUES('V8f-tbJPlLz3bilxrGbS-','i8Vu7BVooqmkVoakuaffa','cta8BePVC0IMNlQglRtP3','skip');
INSERT INTO "votes" VALUES('FqpbGxviUNVRwR2Kj3kr7','a1tj_rXpA0l9_zgz4fbe_','cta8BePVC0IMNlQglRtP3','maybe');
INSERT INTO "votes" VALUES('BKZcsMBdQ70pcsILWnNjP','pt9rvR8msdY_BHlGEajIH','L5bvB1Clw2aUDkC-1ZW7q','maybe');
INSERT INTO "votes" VALUES('MUEFHaUOXi-VYbgTBiOB9','lqKwRFAZr5EDWHtWwoz8N','L5bvB1Clw2aUDkC-1ZW7q','interested');
INSERT INTO "votes" VALUES('qcmbDjiKK2l69nt2Y0qkp','I95fl-z-TWfo2PJHURMQt','L5bvB1Clw2aUDkC-1ZW7q','skip');
INSERT INTO "votes" VALUES('RqPKnlh9myfZaZXKfxGyL','ddLCfOWYj5dTw_HPk3F-T','qwZrVLGY39oRNpaLI_b_W','interested');
INSERT INTO "votes" VALUES('VrPnOCSTVA-WuTgI06hko','mWgXezvuh4d4enL2NkIdk','qwZrVLGY39oRNpaLI_b_W','skip');
INSERT INTO "votes" VALUES('mMFNEYNPuUqgn4S3v6cTv','uH-5gsybda2jCnN4g61hK','qwZrVLGY39oRNpaLI_b_W','interested');
INSERT INTO "votes" VALUES('oTPTddYHbFjeCDwWqxIkm','ddLCfOWYj5dTw_HPk3F-T','yJkqLlnQTJEgN0Ieh3Pdo','maybe');
INSERT INTO "votes" VALUES('jND0c3KunQCdFXJuM8PPU','i8Vu7BVooqmkVoakuaffa','yJkqLlnQTJEgN0Ieh3Pdo','interested');
INSERT INTO "votes" VALUES('kn1KPyAsXP1j75m3UHIB3','I95fl-z-TWfo2PJHURMQt','yJkqLlnQTJEgN0Ieh3Pdo','maybe');
INSERT INTO "votes" VALUES('BMZ5PsrX6UjqOct10rJCl','fqLA0pRimVBi9SA87BTNx','yJkqLlnQTJEgN0Ieh3Pdo','maybe');
INSERT INTO "votes" VALUES('l8voRC5aTyXJ3dBcOSKk9','a1tj_rXpA0l9_zgz4fbe_','yJkqLlnQTJEgN0Ieh3Pdo','maybe');
INSERT INTO "votes" VALUES('KjcByuqAvsRfpEJbkDb3L','ddLCfOWYj5dTw_HPk3F-T','4fGv9zDzPXyQpDe4jQ_70','maybe');
INSERT INTO "votes" VALUES('JQtscVTRPtXlzfiNmpAbu','i8Vu7BVooqmkVoakuaffa','4fGv9zDzPXyQpDe4jQ_70','interested');
INSERT INTO "votes" VALUES('cpnOvNz8yBPsUFb0O2dtY','uH-5gsybda2jCnN4g61hK','4fGv9zDzPXyQpDe4jQ_70','interested');
INSERT INTO "votes" VALUES('KrQ07OOTpNmWOAiaSVdUG','ddLCfOWYj5dTw_HPk3F-T','BZ23uqNMkLDZ2rK-GsStj','interested');
INSERT INTO "votes" VALUES('HlsERkNPmhBCtyDr0pjcq','i8Vu7BVooqmkVoakuaffa','BZ23uqNMkLDZ2rK-GsStj','maybe');
INSERT INTO "votes" VALUES('1TiJ69J1PN1LvJIIVJzzh','mWgXezvuh4d4enL2NkIdk','BZ23uqNMkLDZ2rK-GsStj','interested');
INSERT INTO "votes" VALUES('CfPp4LPD7dQsSNcfddJyE','lqKwRFAZr5EDWHtWwoz8N','BZ23uqNMkLDZ2rK-GsStj','interested');
INSERT INTO "votes" VALUES('SulWcBuZpmHEib2HkBVwW','ddLCfOWYj5dTw_HPk3F-T','xzM-HYQWQnnH0w2-UQQc4','interested');
INSERT INTO "votes" VALUES('qCFOZ-DTTx67UZE5WCeHd','uH-5gsybda2jCnN4g61hK','xzM-HYQWQnnH0w2-UQQc4','maybe');
INSERT INTO "votes" VALUES('BOX2KNjhuRjTkCczTPQCP','a1tj_rXpA0l9_zgz4fbe_','xzM-HYQWQnnH0w2-UQQc4','maybe');
INSERT INTO "votes" VALUES('Nx9NRylrhkovjl1Kerqyh','ddLCfOWYj5dTw_HPk3F-T','7n9bYYbbKJ086SrolrJqU','interested');
INSERT INTO "votes" VALUES('PLXW5Z2ZSdf9HOK0AcCiJ','pt9rvR8msdY_BHlGEajIH','7n9bYYbbKJ086SrolrJqU','skip');
INSERT INTO "votes" VALUES('KPHxdLyGIZvOkDPNkzRUj','VbP4JWbBiurlq0KLXcfSS','7n9bYYbbKJ086SrolrJqU','interested');
INSERT INTO "votes" VALUES('nLNr73bE-3CB9z3lNvWch','lqKwRFAZr5EDWHtWwoz8N','7n9bYYbbKJ086SrolrJqU','interested');
INSERT INTO "votes" VALUES('zO1s55r8FvE3QL9UOiYRI','I95fl-z-TWfo2PJHURMQt','7n9bYYbbKJ086SrolrJqU','interested');
INSERT INTO "votes" VALUES('F_rexT9SmcPkLbcEULDH2','fqLA0pRimVBi9SA87BTNx','7n9bYYbbKJ086SrolrJqU','maybe');
INSERT INTO "votes" VALUES('lRjzlfm8h2sVAoinsJhSl','VbP4JWbBiurlq0KLXcfSS','mURayqs3bqWVDMphcHHYE','interested');
INSERT INTO "votes" VALUES('bNYBUyuDacXkuu00wtEf0','ddLCfOWYj5dTw_HPk3F-T','KMth5PQ150oKCinadAETH','skip');
INSERT INTO "votes" VALUES('zAnJYxUeWHWVnlHZl9FRJ','pt9rvR8msdY_BHlGEajIH','KMth5PQ150oKCinadAETH','interested');
INSERT INTO "votes" VALUES('Hq1Uu9UQwVoMO4gS_Brfk','I95fl-z-TWfo2PJHURMQt','KMth5PQ150oKCinadAETH','skip');
INSERT INTO "votes" VALUES('kx5J1cqj-BfZOmQ6GvoXV','fqLA0pRimVBi9SA87BTNx','KMth5PQ150oKCinadAETH','maybe');
INSERT INTO "votes" VALUES('77MCDvJrB5ImE4VU6Ej3G','lqKwRFAZr5EDWHtWwoz8N','KBxUc_Z-L8g-qCQ6dt58Q','interested');
INSERT INTO "votes" VALUES('2CngMXJYsfuAL5WqYU1GO','I95fl-z-TWfo2PJHURMQt','KBxUc_Z-L8g-qCQ6dt58Q','interested');
INSERT INTO "votes" VALUES('gZOGyvi29G82XFZFu0d5k','ddLCfOWYj5dTw_HPk3F-T','wOarMxmCKkJt5mNNAtULo','maybe');
INSERT INTO "votes" VALUES('q7tB2rIjtDcIhJc9MJOt5','mWgXezvuh4d4enL2NkIdk','wOarMxmCKkJt5mNNAtULo','interested');
INSERT INTO "votes" VALUES('h-GrEWBryWH_oVvM6IcCK','VbP4JWbBiurlq0KLXcfSS','wOarMxmCKkJt5mNNAtULo','interested');
INSERT INTO "votes" VALUES('8PqJaGqW1m3upPyAYSOkC','lqKwRFAZr5EDWHtWwoz8N','wOarMxmCKkJt5mNNAtULo','interested');
INSERT INTO "votes" VALUES('mZy_bdpHEYi85TvNLjDPS','I95fl-z-TWfo2PJHURMQt','wOarMxmCKkJt5mNNAtULo','interested');
INSERT INTO "votes" VALUES('BKgyc89UhTKPpo3sUbS0E','fqLA0pRimVBi9SA87BTNx','wOarMxmCKkJt5mNNAtULo','maybe');
INSERT INTO "votes" VALUES('QoIoDJRI6fTolhT_Id5PM','mWgXezvuh4d4enL2NkIdk','yjUc8mIHHHAPhmuZhFc9g','interested');
INSERT INTO "votes" VALUES('GHitZcYCRp_W-xJIT0HsX','uH-5gsybda2jCnN4g61hK','yjUc8mIHHHAPhmuZhFc9g','interested');
INSERT INTO "votes" VALUES('pxT9NbOq8WB5SEeCLmzZD','i8Vu7BVooqmkVoakuaffa','BvX0eMk9GexWC0a8pVXXD','maybe');
INSERT INTO "votes" VALUES('8WVjOWsa3fTb-zxoX_30f','mWgXezvuh4d4enL2NkIdk','BvX0eMk9GexWC0a8pVXXD','interested');
INSERT INTO "votes" VALUES('JRdYUdUj8eow_03mtCkFH','VbP4JWbBiurlq0KLXcfSS','BvX0eMk9GexWC0a8pVXXD','maybe');
INSERT INTO "votes" VALUES('ImwKRXBhcOJrLFy2YBbV6','a1tj_rXpA0l9_zgz4fbe_','BvX0eMk9GexWC0a8pVXXD','skip');
INSERT INTO "votes" VALUES('cPapl7a4IADlDuqg0iWb1','ddLCfOWYj5dTw_HPk3F-T','pkFEiBJvjuE-VnVLNDvSF','interested');
INSERT INTO "votes" VALUES('pEPL_XZfn2r0-zKzN1EkP','pt9rvR8msdY_BHlGEajIH','pkFEiBJvjuE-VnVLNDvSF','maybe');
INSERT INTO "votes" VALUES('4BgpOrdyCMuV0vpxp4Qi9','i8Vu7BVooqmkVoakuaffa','pkFEiBJvjuE-VnVLNDvSF','interested');
INSERT INTO "votes" VALUES('_1C8kQrLdlqxEU8rRiKTI','VbP4JWbBiurlq0KLXcfSS','pkFEiBJvjuE-VnVLNDvSF','maybe');
INSERT INTO "votes" VALUES('SXrzjjJ86o2_u2wRcvo6U','lqKwRFAZr5EDWHtWwoz8N','pkFEiBJvjuE-VnVLNDvSF','interested');
INSERT INTO "votes" VALUES('kFaCGZJdcxGmDi8xrdE-u','I95fl-z-TWfo2PJHURMQt','pkFEiBJvjuE-VnVLNDvSF','interested');
INSERT INTO "votes" VALUES('-tQW9Dov-WXH_3cOwEf04','a1tj_rXpA0l9_zgz4fbe_','pkFEiBJvjuE-VnVLNDvSF','maybe');
INSERT INTO "votes" VALUES('Cvqn9qt1n1vPWj6X6PUFH','tB3Dm7bNtOvSG8XHLJ4Ii','Ibd9CyIgcbBPPYGPI_rgK','maybe');
INSERT INTO "votes" VALUES('HvS4AhACqOuXUCJp0_EUa','4fLmpvQT88UhOsrRAWS5D','Ibd9CyIgcbBPPYGPI_rgK','skip');
INSERT INTO "votes" VALUES('dz7mv-G2cRR2hFFC77Pay','tzYNZbEJs2T89mFmYDtmU','Ibd9CyIgcbBPPYGPI_rgK','skip');
INSERT INTO "votes" VALUES('VtcsaMsfRW4JR9BO1Uesy','1uyucrC3EfRXPaFQ4tpDV','Ibd9CyIgcbBPPYGPI_rgK','maybe');
INSERT INTO "votes" VALUES('UYruYUrFbyOj7vbf7WetM','OmJar4wvwmDV-T8UAolBU','Ibd9CyIgcbBPPYGPI_rgK','skip');
INSERT INTO "votes" VALUES('WkF6kzO8WqeVEiRKtfU6M','w6Y1RxMNOYlJDu94vQ0CI','Ibd9CyIgcbBPPYGPI_rgK','interested');
INSERT INTO "votes" VALUES('_DRirOzLcdSZECNQmIhF-','UfZEAxwaCGABP3uSoX02x','Ibd9CyIgcbBPPYGPI_rgK','interested');
INSERT INTO "votes" VALUES('kkI6M5W9CHdjYtmtyC0fM','DlWOX1mwcduc7Coh1Z9K-','Ibd9CyIgcbBPPYGPI_rgK','skip');
INSERT INTO "votes" VALUES('TPC73AcAd_Y2ZOpOxWtTK','tB3Dm7bNtOvSG8XHLJ4Ii','XSPshEZ6ArEdGjiux2KtF','skip');
INSERT INTO "votes" VALUES('Y5FcUPyGFvmxMFM6oLSXN','APGYl-HNkGgfFPbDUiuGE','XSPshEZ6ArEdGjiux2KtF','skip');
INSERT INTO "votes" VALUES('L5qLXgolpdeeVTXHWAtZ_','tzYNZbEJs2T89mFmYDtmU','XSPshEZ6ArEdGjiux2KtF','skip');
INSERT INTO "votes" VALUES('t94aJHQB9kgCEjjdsjd4n','1uyucrC3EfRXPaFQ4tpDV','XSPshEZ6ArEdGjiux2KtF','interested');
INSERT INTO "votes" VALUES('GvJFEWVqS-rpqBDDGET0e','w6Y1RxMNOYlJDu94vQ0CI','XSPshEZ6ArEdGjiux2KtF','skip');
INSERT INTO "votes" VALUES('xtw-RFRtB1TYyO4eZuOMU','USTAU0AESFmFvnSSzJr09','XSPshEZ6ArEdGjiux2KtF','maybe');
INSERT INTO "votes" VALUES('MSy3b-qZQthf0eYIGfKH3','LJKLD1XNVhH3FAgfRl1cs','X_NPDomP_Zslg5iyUJs9m','maybe');
INSERT INTO "votes" VALUES('We7KYIgMA0Tfom1UvInXq','tzYNZbEJs2T89mFmYDtmU','X_NPDomP_Zslg5iyUJs9m','interested');
INSERT INTO "votes" VALUES('VKCMoilZHyStw86A9kwv5','NEO-hXGvnr9_YtChw0BMp','X_NPDomP_Zslg5iyUJs9m','interested');
INSERT INTO "votes" VALUES('ROu4XMpCyfGVtwG8naufL','VJbnMUxmLr_7S3P-wsHM5','X_NPDomP_Zslg5iyUJs9m','skip');
INSERT INTO "votes" VALUES('wjM9bLFQf3EOWO2w6URJM','bC661ktUXlLCq0QZc621U','X_NPDomP_Zslg5iyUJs9m','maybe');
INSERT INTO "votes" VALUES('EIAuTNJgHJL_4w8hcwG5N','hMGUiisoVi0u8ROgMh7VQ','X_NPDomP_Zslg5iyUJs9m','skip');
INSERT INTO "votes" VALUES('H52bVpbizpGDjnjkgX_C2','UfZEAxwaCGABP3uSoX02x','X_NPDomP_Zslg5iyUJs9m','skip');
INSERT INTO "votes" VALUES('KBOh28h6PWq6fGpe-OHxF','DlWOX1mwcduc7Coh1Z9K-','X_NPDomP_Zslg5iyUJs9m','skip');
INSERT INTO "votes" VALUES('FVfW2EsQIG9Y77ovv9r0C','tb1yhmlCuIFPd3lqXQp4c','BSrY9UEkcxZIE8FBWwE1c','skip');
INSERT INTO "votes" VALUES('V2svG0zgPVs9002FZU73_','4fLmpvQT88UhOsrRAWS5D','BSrY9UEkcxZIE8FBWwE1c','interested');
INSERT INTO "votes" VALUES('zrDcsUD6ToKiZvP1Kb9Wd','APGYl-HNkGgfFPbDUiuGE','BSrY9UEkcxZIE8FBWwE1c','interested');
INSERT INTO "votes" VALUES('u-xfXI7X-_knJmie7O8bG','tzYNZbEJs2T89mFmYDtmU','BSrY9UEkcxZIE8FBWwE1c','interested');
INSERT INTO "votes" VALUES('l9GEMDdLJL_cYz-OIvPle','NEO-hXGvnr9_YtChw0BMp','BSrY9UEkcxZIE8FBWwE1c','maybe');
INSERT INTO "votes" VALUES('-Xr5azdbzBEtYOxxsJKhW','OmJar4wvwmDV-T8UAolBU','BSrY9UEkcxZIE8FBWwE1c','maybe');
INSERT INTO "votes" VALUES('C9N5UaEau3slc6NxWyXIE','bC661ktUXlLCq0QZc621U','BSrY9UEkcxZIE8FBWwE1c','interested');
INSERT INTO "votes" VALUES('JF3SZwPkpUlITc6OEMksU','UfZEAxwaCGABP3uSoX02x','BSrY9UEkcxZIE8FBWwE1c','maybe');
INSERT INTO "votes" VALUES('vH3BkRw3vWxh4kyVukLZy','DlWOX1mwcduc7Coh1Z9K-','BSrY9UEkcxZIE8FBWwE1c','interested');
INSERT INTO "votes" VALUES('NrnuBMLooWsR8pLvXfHTe','4fLmpvQT88UhOsrRAWS5D','rHCnnQdlYZb7G9fK1_Lfn','maybe');
INSERT INTO "votes" VALUES('bEoNRS9EU_lZZqv4Oife3','APGYl-HNkGgfFPbDUiuGE','rHCnnQdlYZb7G9fK1_Lfn','maybe');
INSERT INTO "votes" VALUES('9AL6tpSPWCkNsnO5jItGq','OmJar4wvwmDV-T8UAolBU','rHCnnQdlYZb7G9fK1_Lfn','interested');
INSERT INTO "votes" VALUES('fhTnaMcM83_LZ0uIFtvVK','USTAU0AESFmFvnSSzJr09','rHCnnQdlYZb7G9fK1_Lfn','interested');
INSERT INTO "votes" VALUES('QUNcI4TPgNQe9PxykO0Wb','4yLXCAKvq-eCeCakxFHvz','rHCnnQdlYZb7G9fK1_Lfn','interested');
INSERT INTO "votes" VALUES('uL9rXhAHFSS4onNbo_aFB','tzYNZbEJs2T89mFmYDtmU','GYw1V6BkLI2hSYck-tSwT','interested');
INSERT INTO "votes" VALUES('kKK2SNeAKivlPmhmuCLFm','NEO-hXGvnr9_YtChw0BMp','GYw1V6BkLI2hSYck-tSwT','maybe');
INSERT INTO "votes" VALUES('LA3W0Ch70MSSLeR79uHOf','1uyucrC3EfRXPaFQ4tpDV','GYw1V6BkLI2hSYck-tSwT','skip');
INSERT INTO "votes" VALUES('ONra3qkVNZxb6TSYzTWK7','VJbnMUxmLr_7S3P-wsHM5','GYw1V6BkLI2hSYck-tSwT','interested');
INSERT INTO "votes" VALUES('Ej8AYs_HtisE28ESNNmhb','OmJar4wvwmDV-T8UAolBU','GYw1V6BkLI2hSYck-tSwT','skip');
INSERT INTO "votes" VALUES('8gleXsB52Kso_bvIJ9wKN','USTAU0AESFmFvnSSzJr09','GYw1V6BkLI2hSYck-tSwT','maybe');
INSERT INTO "votes" VALUES('_Psq3gUm-Uvv64SAIGoVh','4yLXCAKvq-eCeCakxFHvz','GYw1V6BkLI2hSYck-tSwT','maybe');
INSERT INTO "votes" VALUES('d-6nzdm5SHirfKVD9VxQf','4fLmpvQT88UhOsrRAWS5D','-fBX_k5XrRhC34ZkNM75j','skip');
INSERT INTO "votes" VALUES('iL_Nm20IRDWr8qH_M9dvz','LJKLD1XNVhH3FAgfRl1cs','-fBX_k5XrRhC34ZkNM75j','interested');
INSERT INTO "votes" VALUES('fVy6-YrsUjbX0-8vnTkZk','tzYNZbEJs2T89mFmYDtmU','-fBX_k5XrRhC34ZkNM75j','interested');
INSERT INTO "votes" VALUES('ZRZT4BSwY1sVVbjNMl3yi','A0hMkVz45HY82W3j23WJv','-fBX_k5XrRhC34ZkNM75j','maybe');
INSERT INTO "votes" VALUES('oVSrYl3nQq-hygTvDXUP0','OmJar4wvwmDV-T8UAolBU','-fBX_k5XrRhC34ZkNM75j','maybe');
INSERT INTO "votes" VALUES('-mfTQATuRJEOtOFSMf6wk','hMGUiisoVi0u8ROgMh7VQ','-fBX_k5XrRhC34ZkNM75j','interested');
INSERT INTO "votes" VALUES('d9mYNKSBuPVRxjjismgko','DlWOX1mwcduc7Coh1Z9K-','-fBX_k5XrRhC34ZkNM75j','maybe');
INSERT INTO "votes" VALUES('9A2Y7e0t6yoGuoTi0kZQn','4fLmpvQT88UhOsrRAWS5D','Uhhj8ixIeF9Y_Dz2pGFF8','interested');
INSERT INTO "votes" VALUES('u3QnHJtqzJVHVOrBJ1WLm','LJKLD1XNVhH3FAgfRl1cs','Uhhj8ixIeF9Y_Dz2pGFF8','interested');
INSERT INTO "votes" VALUES('BQpsfoMPPOtLzyQOTuKVJ','APGYl-HNkGgfFPbDUiuGE','Uhhj8ixIeF9Y_Dz2pGFF8','interested');
INSERT INTO "votes" VALUES('KFW0SHvZ_nf9MHr8DVGsI','tzYNZbEJs2T89mFmYDtmU','Uhhj8ixIeF9Y_Dz2pGFF8','maybe');
INSERT INTO "votes" VALUES('-0IFdIQ2LJAk-pNnkly3p','NEO-hXGvnr9_YtChw0BMp','Uhhj8ixIeF9Y_Dz2pGFF8','skip');
INSERT INTO "votes" VALUES('SrAa_5ujfeb4vEpBfjMQD','OmJar4wvwmDV-T8UAolBU','Uhhj8ixIeF9Y_Dz2pGFF8','interested');
INSERT INTO "votes" VALUES('Uri5hGzctY-zp98fW33EF','hMGUiisoVi0u8ROgMh7VQ','Uhhj8ixIeF9Y_Dz2pGFF8','maybe');
INSERT INTO "votes" VALUES('wb7mFZGOawSQCc9fpst6-','UfZEAxwaCGABP3uSoX02x','Uhhj8ixIeF9Y_Dz2pGFF8','maybe');
INSERT INTO "votes" VALUES('HlmGujJu6jxr0h7RMtIGk','4yLXCAKvq-eCeCakxFHvz','Uhhj8ixIeF9Y_Dz2pGFF8','maybe');
INSERT INTO "votes" VALUES('EbkC9Th0fkKrDjwZgMBwr','A0hMkVz45HY82W3j23WJv','_GmKYSIJISF4foTVJSBof','skip');
INSERT INTO "votes" VALUES('NJGN8gKaJhLQWLPaSNkS1','NEO-hXGvnr9_YtChw0BMp','_GmKYSIJISF4foTVJSBof','maybe');
INSERT INTO "votes" VALUES('EUcZiK9KjxtMaH5vp4yYF','1uyucrC3EfRXPaFQ4tpDV','_GmKYSIJISF4foTVJSBof','interested');
INSERT INTO "votes" VALUES('r4MwcPc7-G4_scrMh-GLI','VJbnMUxmLr_7S3P-wsHM5','_GmKYSIJISF4foTVJSBof','interested');
INSERT INTO "votes" VALUES('-twrc_zT3VuMzQjwezwZa','OmJar4wvwmDV-T8UAolBU','_GmKYSIJISF4foTVJSBof','interested');
INSERT INTO "votes" VALUES('khVX0tr54iVMtDTlLF3fQ','bC661ktUXlLCq0QZc621U','_GmKYSIJISF4foTVJSBof','interested');
INSERT INTO "votes" VALUES('8gWnMreSBosYyP7ehSU84','KHycvT0s9i_D_N4RSGkkG','_GmKYSIJISF4foTVJSBof','maybe');
INSERT INTO "votes" VALUES('EOsEPjfUWLmxchwwe7xB0','USTAU0AESFmFvnSSzJr09','_GmKYSIJISF4foTVJSBof','maybe');
INSERT INTO "votes" VALUES('dfPQ5u6jtLOEyxB0xlbh6','DlWOX1mwcduc7Coh1Z9K-','_GmKYSIJISF4foTVJSBof','interested');
INSERT INTO "votes" VALUES('iR4nSP7LNkVxqUiHGfD4P','tb1yhmlCuIFPd3lqXQp4c','DoYUtQH20oljgJo5bivaE','maybe');
INSERT INTO "votes" VALUES('uD_fuJj1boeW7Yr9r1sO6','tB3Dm7bNtOvSG8XHLJ4Ii','DoYUtQH20oljgJo5bivaE','maybe');
INSERT INTO "votes" VALUES('IHX46cAeHYVZg8yMsCUKd','4fLmpvQT88UhOsrRAWS5D','DoYUtQH20oljgJo5bivaE','interested');
INSERT INTO "votes" VALUES('0RDfyQKWvLvIg4b4g6qij','tzYNZbEJs2T89mFmYDtmU','DoYUtQH20oljgJo5bivaE','maybe');
INSERT INTO "votes" VALUES('7-V_M3RpT1-1Y19ReF7Wh','VJbnMUxmLr_7S3P-wsHM5','DoYUtQH20oljgJo5bivaE','maybe');
INSERT INTO "votes" VALUES('cReFWSE-dA978klYjEkUm','USTAU0AESFmFvnSSzJr09','DoYUtQH20oljgJo5bivaE','maybe');
INSERT INTO "votes" VALUES('yvNtCM8O5hxt2GJN4uThe','APGYl-HNkGgfFPbDUiuGE','cHBGN_qN-ND2eT0w-AT4O','maybe');
INSERT INTO "votes" VALUES('9m_Jkt0wap1BFiDL5s8VN','A0hMkVz45HY82W3j23WJv','cHBGN_qN-ND2eT0w-AT4O','maybe');
INSERT INTO "votes" VALUES('P2cfqEOeDlpTmgnS8MFA9','1uyucrC3EfRXPaFQ4tpDV','cHBGN_qN-ND2eT0w-AT4O','skip');
INSERT INTO "votes" VALUES('dZJm5iSW1fCIOC5T-1ScU','bC661ktUXlLCq0QZc621U','cHBGN_qN-ND2eT0w-AT4O','interested');
INSERT INTO "votes" VALUES('cSW0nhFQL_AmDTAAnF1Gs','hMGUiisoVi0u8ROgMh7VQ','cHBGN_qN-ND2eT0w-AT4O','interested');
INSERT INTO "votes" VALUES('AmxPUmx6JAo_BTI5vbDmV','w6Y1RxMNOYlJDu94vQ0CI','cHBGN_qN-ND2eT0w-AT4O','skip');
INSERT INTO "votes" VALUES('6ekvdBi96qJY55UzR9r76','KHycvT0s9i_D_N4RSGkkG','cHBGN_qN-ND2eT0w-AT4O','skip');
INSERT INTO "votes" VALUES('8qoRCzIt7OJzNcmSbX2tz','USTAU0AESFmFvnSSzJr09','cHBGN_qN-ND2eT0w-AT4O','interested');
INSERT INTO "votes" VALUES('as1115EY8ncZhs40JwuWa','4yLXCAKvq-eCeCakxFHvz','cHBGN_qN-ND2eT0w-AT4O','interested');
INSERT INTO "votes" VALUES('8WsPVT25x3-KJ3w4237di','4fLmpvQT88UhOsrRAWS5D','n9YyeiaZO8dOXrw0twHet','interested');
INSERT INTO "votes" VALUES('REigODfiJb5SMNSXt6Df9','w6Y1RxMNOYlJDu94vQ0CI','n9YyeiaZO8dOXrw0twHet','maybe');
INSERT INTO "votes" VALUES('5eC_jApPL-Um_GUBDMQdT','DlWOX1mwcduc7Coh1Z9K-','n9YyeiaZO8dOXrw0twHet','skip');
INSERT INTO "votes" VALUES('4udxZFY9PisyWufsXm_8o','APGYl-HNkGgfFPbDUiuGE','8ZvIzaxtqVZ-ZIX3tJvkl','interested');
INSERT INTO "votes" VALUES('7tGbQhO2BGf52bWUyjGBK','tzYNZbEJs2T89mFmYDtmU','8ZvIzaxtqVZ-ZIX3tJvkl','interested');
INSERT INTO "votes" VALUES('4hWOba1HpeXMjo5FAmyhJ','NEO-hXGvnr9_YtChw0BMp','8ZvIzaxtqVZ-ZIX3tJvkl','maybe');
INSERT INTO "votes" VALUES('jY4ZnvkDzSCirEVSh9NK3','hMGUiisoVi0u8ROgMh7VQ','8ZvIzaxtqVZ-ZIX3tJvkl','maybe');
INSERT INTO "votes" VALUES('8eSUz-FdEI5oJyadJpXnS','KHycvT0s9i_D_N4RSGkkG','8ZvIzaxtqVZ-ZIX3tJvkl','interested');
INSERT INTO "votes" VALUES('K9pi49awK50AXRetZbLqd','UfZEAxwaCGABP3uSoX02x','8ZvIzaxtqVZ-ZIX3tJvkl','interested');
INSERT INTO "votes" VALUES('Ys198idTkFGI8PKK0FQdF','4yLXCAKvq-eCeCakxFHvz','8ZvIzaxtqVZ-ZIX3tJvkl','skip');
INSERT INTO "votes" VALUES('PlyTdcufz-oa1xcGdnEIW','DlWOX1mwcduc7Coh1Z9K-','8ZvIzaxtqVZ-ZIX3tJvkl','interested');
INSERT INTO "votes" VALUES('o8ucb5kZQhCeywhbZgleJ','tb1yhmlCuIFPd3lqXQp4c','OLnjNXJ3TDcaT-sgt8YLr','interested');
INSERT INTO "votes" VALUES('ZfdpTqUNCUnPH0d63Z_rQ','tB3Dm7bNtOvSG8XHLJ4Ii','OLnjNXJ3TDcaT-sgt8YLr','skip');
INSERT INTO "votes" VALUES('jgXVrx9ZCYHAOpkBFbcCs','tzYNZbEJs2T89mFmYDtmU','OLnjNXJ3TDcaT-sgt8YLr','skip');
INSERT INTO "votes" VALUES('NLRQ4PfQFzPQPk2_23_GM','A0hMkVz45HY82W3j23WJv','OLnjNXJ3TDcaT-sgt8YLr','maybe');
INSERT INTO "votes" VALUES('MwxQum0Gu4Q15GbRzTfv4','bC661ktUXlLCq0QZc621U','OLnjNXJ3TDcaT-sgt8YLr','maybe');
INSERT INTO "votes" VALUES('vUMHW_Zq-fWd3adxqBov5','KHycvT0s9i_D_N4RSGkkG','OLnjNXJ3TDcaT-sgt8YLr','interested');
INSERT INTO "votes" VALUES('qr-trkFzdTjTRT59rR_v7','UfZEAxwaCGABP3uSoX02x','OLnjNXJ3TDcaT-sgt8YLr','maybe');
INSERT INTO "votes" VALUES('FXhdd53wW6N7C1CXRZVLA','USTAU0AESFmFvnSSzJr09','OLnjNXJ3TDcaT-sgt8YLr','maybe');
INSERT INTO "votes" VALUES('-n_xRjSxCRCwZmdj2qMr6','4yLXCAKvq-eCeCakxFHvz','OLnjNXJ3TDcaT-sgt8YLr','skip');
INSERT INTO "votes" VALUES('MdRTkeumPNWHAcm2j6hnM','DlWOX1mwcduc7Coh1Z9K-','OLnjNXJ3TDcaT-sgt8YLr','maybe');
INSERT INTO "votes" VALUES('URZ_zidxghK7dqyMy9TfH','APGYl-HNkGgfFPbDUiuGE','SYc1V7FYFUVBg1VFbc3VC','skip');
INSERT INTO "votes" VALUES('z9f0vJR3tfakO_QQ5gs3x','A0hMkVz45HY82W3j23WJv','SYc1V7FYFUVBg1VFbc3VC','maybe');
INSERT INTO "votes" VALUES('QBSJm36AnTnrVwpH-8BL7','VJbnMUxmLr_7S3P-wsHM5','SYc1V7FYFUVBg1VFbc3VC','skip');
INSERT INTO "votes" VALUES('OQxULV6ZzhZLYLo7xe5Ec','OmJar4wvwmDV-T8UAolBU','SYc1V7FYFUVBg1VFbc3VC','skip');
INSERT INTO "votes" VALUES('SlGsYUBJQw4wgW7EwCdUw','w6Y1RxMNOYlJDu94vQ0CI','SYc1V7FYFUVBg1VFbc3VC','interested');
INSERT INTO "votes" VALUES('lVD4atXWSsI3g5oQhbXlJ','KHycvT0s9i_D_N4RSGkkG','SYc1V7FYFUVBg1VFbc3VC','interested');
INSERT INTO "votes" VALUES('9paf8q1yM0c4V0QLMIYRc','4yLXCAKvq-eCeCakxFHvz','SYc1V7FYFUVBg1VFbc3VC','skip');
INSERT INTO "votes" VALUES('YIoOs6tZhpWhBhyJPa-zG','LJKLD1XNVhH3FAgfRl1cs','qIQvsRT24_9hQ3BaxOvW9','maybe');
INSERT INTO "votes" VALUES('NQdlTBnK2CV5IIPaw2vT-','APGYl-HNkGgfFPbDUiuGE','qIQvsRT24_9hQ3BaxOvW9','maybe');
INSERT INTO "votes" VALUES('XYpL3xhDQ6G6ilWP4F-iN','tzYNZbEJs2T89mFmYDtmU','qIQvsRT24_9hQ3BaxOvW9','skip');
INSERT INTO "votes" VALUES('6w9VGf03zlW0q-giEY2jp','1uyucrC3EfRXPaFQ4tpDV','qIQvsRT24_9hQ3BaxOvW9','interested');
INSERT INTO "votes" VALUES('NYC-9CWjPNUvI_wwgF0yb','VJbnMUxmLr_7S3P-wsHM5','qIQvsRT24_9hQ3BaxOvW9','interested');
INSERT INTO "votes" VALUES('23PMH2wYfjQPk3ygM2vxs','USTAU0AESFmFvnSSzJr09','qIQvsRT24_9hQ3BaxOvW9','maybe');
INSERT INTO "votes" VALUES('FcIDW_o3L8_XjtUMm7U78','NEO-hXGvnr9_YtChw0BMp','HVazLUHSOShv-AIt8bClb','interested');
INSERT INTO "votes" VALUES('M9kbKYGG9gkP6cQGivihZ','1uyucrC3EfRXPaFQ4tpDV','HVazLUHSOShv-AIt8bClb','interested');
INSERT INTO "votes" VALUES('SQpa7AUEAuOaW_BhJRYuC','hMGUiisoVi0u8ROgMh7VQ','HVazLUHSOShv-AIt8bClb','maybe');
INSERT INTO "votes" VALUES('u96aEov2qtw8hK-BKjeh6','USTAU0AESFmFvnSSzJr09','HVazLUHSOShv-AIt8bClb','interested');
INSERT INTO "votes" VALUES('aZ3d3Hr2HKr2jJNKtXy5b','1uyucrC3EfRXPaFQ4tpDV','W0TYmfMm6AvjO6yMwi_WA','maybe');
INSERT INTO "votes" VALUES('Z3iT2EdfJByrPDN8HtVXT','VJbnMUxmLr_7S3P-wsHM5','W0TYmfMm6AvjO6yMwi_WA','interested');
INSERT INTO "votes" VALUES('75-NvKnuufApxaFv5Yw-4','hMGUiisoVi0u8ROgMh7VQ','W0TYmfMm6AvjO6yMwi_WA','interested');
INSERT INTO "votes" VALUES('YklOO3G8lWBtq7EllGjtD','w6Y1RxMNOYlJDu94vQ0CI','W0TYmfMm6AvjO6yMwi_WA','skip');
INSERT INTO "votes" VALUES('2QEKU0iYoXatyYJV6ySgj','KHycvT0s9i_D_N4RSGkkG','W0TYmfMm6AvjO6yMwi_WA','skip');
INSERT INTO "votes" VALUES('PkR7-tyM_dOhe3kI-FL-Y','tB3Dm7bNtOvSG8XHLJ4Ii','Ck9MB_97Cn6vz7iqrwC0H','interested');
INSERT INTO "votes" VALUES('Vye3M5W4rPkcKN3CDnBSY','APGYl-HNkGgfFPbDUiuGE','Ck9MB_97Cn6vz7iqrwC0H','maybe');
INSERT INTO "votes" VALUES('9RdNi1qrL1B3StfuaB4JJ','tzYNZbEJs2T89mFmYDtmU','Ck9MB_97Cn6vz7iqrwC0H','interested');
INSERT INTO "votes" VALUES('qp311Uv32VxTqHSAMO0yh','w6Y1RxMNOYlJDu94vQ0CI','Ck9MB_97Cn6vz7iqrwC0H','interested');
INSERT INTO "votes" VALUES('2HbdhQd0L-XFBuJJFlK2M','UfZEAxwaCGABP3uSoX02x','Ck9MB_97Cn6vz7iqrwC0H','skip');
INSERT INTO "votes" VALUES('vb9c-ux2K1YvITo7Dcz4A','tb1yhmlCuIFPd3lqXQp4c','8kxGaBDGIDf182n_zdpjU','skip');
INSERT INTO "votes" VALUES('wp--6gdWhazvFnwRqm_yC','tB3Dm7bNtOvSG8XHLJ4Ii','8kxGaBDGIDf182n_zdpjU','maybe');
INSERT INTO "votes" VALUES('MnsMdwE8yfk1LoBjcwt6I','A0hMkVz45HY82W3j23WJv','8kxGaBDGIDf182n_zdpjU','skip');
INSERT INTO "votes" VALUES('HVu52ts70UQKG9M9YPvMN','1uyucrC3EfRXPaFQ4tpDV','8kxGaBDGIDf182n_zdpjU','interested');
INSERT INTO "votes" VALUES('27TWTLSGguD1O85DJYBpT','hMGUiisoVi0u8ROgMh7VQ','8kxGaBDGIDf182n_zdpjU','skip');
INSERT INTO "votes" VALUES('9m2CuMdGtShwH2aINnAQH','KHycvT0s9i_D_N4RSGkkG','8kxGaBDGIDf182n_zdpjU','skip');
INSERT INTO "votes" VALUES('V0fqo3dK1qSuuNe9Zalcs','DlWOX1mwcduc7Coh1Z9K-','8kxGaBDGIDf182n_zdpjU','maybe');
INSERT INTO "votes" VALUES('Y9rU-lFgMAEjgfOuuf6cN','tB3Dm7bNtOvSG8XHLJ4Ii','USzb5derH-afYF1aiK5FP','maybe');
INSERT INTO "votes" VALUES('LwK5weVNwLabfQ5FZtabj','4fLmpvQT88UhOsrRAWS5D','USzb5derH-afYF1aiK5FP','interested');
INSERT INTO "votes" VALUES('pOtKaOrZiQWQezJR6zHBV','VJbnMUxmLr_7S3P-wsHM5','USzb5derH-afYF1aiK5FP','maybe');
INSERT INTO "votes" VALUES('nwt2GNH6FyULC7PnrwTE_','OmJar4wvwmDV-T8UAolBU','USzb5derH-afYF1aiK5FP','interested');
INSERT INTO "votes" VALUES('PKh64kXh2QfauhrsGQ-PX','bC661ktUXlLCq0QZc621U','USzb5derH-afYF1aiK5FP','skip');
INSERT INTO "votes" VALUES('2hyBCCnbGAG9DFg0p4qcL','USTAU0AESFmFvnSSzJr09','USzb5derH-afYF1aiK5FP','maybe');
INSERT INTO "votes" VALUES('U6w0Gnqspkk7bHStC_Rc8','4yLXCAKvq-eCeCakxFHvz','USzb5derH-afYF1aiK5FP','maybe');
INSERT INTO "votes" VALUES('ffRsLSxsbAhWrDdPo6xf_','DlWOX1mwcduc7Coh1Z9K-','USzb5derH-afYF1aiK5FP','maybe');
INSERT INTO "votes" VALUES('FQUR24INgr3X0GO8zpegl','tb1yhmlCuIFPd3lqXQp4c','KJLyTDyiMNjduLdyu_tq3','skip');
INSERT INTO "votes" VALUES('nUTwNszjR7RZ9IhOEPJAZ','tB3Dm7bNtOvSG8XHLJ4Ii','KJLyTDyiMNjduLdyu_tq3','interested');
INSERT INTO "votes" VALUES('0wrAs1R7HcBXwiWTjJFF9','NEO-hXGvnr9_YtChw0BMp','KJLyTDyiMNjduLdyu_tq3','maybe');
INSERT INTO "votes" VALUES('llwhqysSB-pLzOX3mzXgN','bC661ktUXlLCq0QZc621U','KJLyTDyiMNjduLdyu_tq3','interested');
INSERT INTO "votes" VALUES('VLWYUqDDYSr5hrAlJQBgA','hMGUiisoVi0u8ROgMh7VQ','KJLyTDyiMNjduLdyu_tq3','maybe');
INSERT INTO "votes" VALUES('sK0XlOP1xR0R1MsurUdk7','w6Y1RxMNOYlJDu94vQ0CI','KJLyTDyiMNjduLdyu_tq3','maybe');
INSERT INTO "votes" VALUES('uSrQGTObPBYzlb1c8LM3w','USTAU0AESFmFvnSSzJr09','KJLyTDyiMNjduLdyu_tq3','maybe');
INSERT INTO "votes" VALUES('tn-MZ8dkHJm9YHlbPAKqe','tb1yhmlCuIFPd3lqXQp4c','KO_gt-EloHeTuSzM8E9f4','interested');
INSERT INTO "votes" VALUES('dIlgkrYi2QBHlku9qQGsM','LJKLD1XNVhH3FAgfRl1cs','KO_gt-EloHeTuSzM8E9f4','interested');
INSERT INTO "votes" VALUES('VX5r_JHha3a5ivzrNNr97','tzYNZbEJs2T89mFmYDtmU','KO_gt-EloHeTuSzM8E9f4','skip');
INSERT INTO "votes" VALUES('1Qv16efo1hW2b6hCnr2Vf','NEO-hXGvnr9_YtChw0BMp','KO_gt-EloHeTuSzM8E9f4','skip');
INSERT INTO "votes" VALUES('MH4J0bIFVPOVuOoVfFYVK','1uyucrC3EfRXPaFQ4tpDV','KO_gt-EloHeTuSzM8E9f4','maybe');
INSERT INTO "votes" VALUES('98m8FIVW3AQDuTVC-8mTI','OmJar4wvwmDV-T8UAolBU','KO_gt-EloHeTuSzM8E9f4','skip');
INSERT INTO "votes" VALUES('jW15U-4PY08u_VeCivwmL','4yLXCAKvq-eCeCakxFHvz','KO_gt-EloHeTuSzM8E9f4','interested');
INSERT INTO "votes" VALUES('_djQe_LLGZhTcrLp1UCN4','tB3Dm7bNtOvSG8XHLJ4Ii','VoniPKunQy6yVD3Is_tWy','maybe');
INSERT INTO "votes" VALUES('BtOUWKYlg1EF3sl8CPlce','tzYNZbEJs2T89mFmYDtmU','VoniPKunQy6yVD3Is_tWy','skip');
INSERT INTO "votes" VALUES('ZK6x3AB3fSbH7gsBO7SPt','NEO-hXGvnr9_YtChw0BMp','VoniPKunQy6yVD3Is_tWy','skip');
INSERT INTO "votes" VALUES('sv-TRXwfcOP_10gBONAyT','1uyucrC3EfRXPaFQ4tpDV','VoniPKunQy6yVD3Is_tWy','maybe');
INSERT INTO "votes" VALUES('q347fqMPTnovi_YxgSo6O','VJbnMUxmLr_7S3P-wsHM5','VoniPKunQy6yVD3Is_tWy','maybe');
INSERT INTO "votes" VALUES('XylkoTqIFCEbj19ZF_z_O','KHycvT0s9i_D_N4RSGkkG','VoniPKunQy6yVD3Is_tWy','interested');
INSERT INTO "votes" VALUES('kXNmXBS3L9smZ-Ky0dIE8','4yLXCAKvq-eCeCakxFHvz','VoniPKunQy6yVD3Is_tWy','interested');
INSERT INTO "votes" VALUES('AOiwzox9Pr5E1J6BmNrRv','4fLmpvQT88UhOsrRAWS5D','1PfhH4CZsXP0dWT4I8C7l','maybe');
INSERT INTO "votes" VALUES('MpDwdFMT7OetMKc-y4MV3','APGYl-HNkGgfFPbDUiuGE','1PfhH4CZsXP0dWT4I8C7l','interested');
INSERT INTO "votes" VALUES('-qRqiEiIyLkafqH0ITLpO','tzYNZbEJs2T89mFmYDtmU','1PfhH4CZsXP0dWT4I8C7l','maybe');
INSERT INTO "votes" VALUES('KoAs3IrzinKbRHOvBnz0g','1uyucrC3EfRXPaFQ4tpDV','1PfhH4CZsXP0dWT4I8C7l','interested');
INSERT INTO "votes" VALUES('rUJUSIMzDzuhR3yGQDIpa','OmJar4wvwmDV-T8UAolBU','1PfhH4CZsXP0dWT4I8C7l','maybe');
INSERT INTO "votes" VALUES('vDq6cuHjV0N2gqmIWTS3Z','UfZEAxwaCGABP3uSoX02x','1PfhH4CZsXP0dWT4I8C7l','interested');
INSERT INTO "votes" VALUES('j_pfzLez4ZOgS5TWlWuNf','4fLmpvQT88UhOsrRAWS5D','cta8BePVC0IMNlQglRtP3','maybe');
INSERT INTO "votes" VALUES('qzmGVZH_8wCkp5tvvl0vm','LJKLD1XNVhH3FAgfRl1cs','cta8BePVC0IMNlQglRtP3','interested');
INSERT INTO "votes" VALUES('k1s_Hdy8S_XSU6RJOqoRF','APGYl-HNkGgfFPbDUiuGE','cta8BePVC0IMNlQglRtP3','skip');
INSERT INTO "votes" VALUES('zhPdoJHcjtJUNyTItmu1r','tzYNZbEJs2T89mFmYDtmU','cta8BePVC0IMNlQglRtP3','maybe');
INSERT INTO "votes" VALUES('XX2g5MnEqfw9fbrmY9S4i','NEO-hXGvnr9_YtChw0BMp','cta8BePVC0IMNlQglRtP3','skip');
INSERT INTO "votes" VALUES('OENt_2BhJu1N2x9EgO_sJ','VJbnMUxmLr_7S3P-wsHM5','cta8BePVC0IMNlQglRtP3','interested');
INSERT INTO "votes" VALUES('-JYYeRHtsmmStX2RkLkUQ','OmJar4wvwmDV-T8UAolBU','cta8BePVC0IMNlQglRtP3','interested');
INSERT INTO "votes" VALUES('b7Su1IbA6HYWBLHEIQ5jr','bC661ktUXlLCq0QZc621U','cta8BePVC0IMNlQglRtP3','interested');
INSERT INTO "votes" VALUES('ZNwvxDMKe1GrniA0TAedQ','UfZEAxwaCGABP3uSoX02x','cta8BePVC0IMNlQglRtP3','skip');
INSERT INTO "votes" VALUES('7Xz8zk83hcBJgZ4gwYVU5','DlWOX1mwcduc7Coh1Z9K-','cta8BePVC0IMNlQglRtP3','maybe');
INSERT INTO "votes" VALUES('eVnCefZqiCYSlyK7KJDsy','tb1yhmlCuIFPd3lqXQp4c','L5bvB1Clw2aUDkC-1ZW7q','skip');
INSERT INTO "votes" VALUES('rWXCrattckQj-J0c_1pqZ','APGYl-HNkGgfFPbDUiuGE','L5bvB1Clw2aUDkC-1ZW7q','skip');
INSERT INTO "votes" VALUES('4_vzEr4QHgKwOoIG8HAED','tzYNZbEJs2T89mFmYDtmU','L5bvB1Clw2aUDkC-1ZW7q','maybe');
INSERT INTO "votes" VALUES('RrhhjJtcWO7jUC1iXynaC','A0hMkVz45HY82W3j23WJv','L5bvB1Clw2aUDkC-1ZW7q','maybe');
INSERT INTO "votes" VALUES('iVrzJMzQV5q3QMI8N_sQw','OmJar4wvwmDV-T8UAolBU','L5bvB1Clw2aUDkC-1ZW7q','interested');
INSERT INTO "votes" VALUES('IV7uAICKNc7KDLnYlPC2q','4yLXCAKvq-eCeCakxFHvz','L5bvB1Clw2aUDkC-1ZW7q','skip');
INSERT INTO "votes" VALUES('xbQ3e-fPv8U_fq_GS9Ybk','DlWOX1mwcduc7Coh1Z9K-','L5bvB1Clw2aUDkC-1ZW7q','skip');
INSERT INTO "votes" VALUES('VgvtwHxx_BSj3wu9808Vh','tB3Dm7bNtOvSG8XHLJ4Ii','qwZrVLGY39oRNpaLI_b_W','interested');
INSERT INTO "votes" VALUES('49DIFtnbqqH8GZsuQMpaV','4fLmpvQT88UhOsrRAWS5D','qwZrVLGY39oRNpaLI_b_W','maybe');
INSERT INTO "votes" VALUES('WwBBiwl8GZENhk2JfzM0h','DlWOX1mwcduc7Coh1Z9K-','qwZrVLGY39oRNpaLI_b_W','maybe');
INSERT INTO "votes" VALUES('sdauLbhPaC9-W7l9XtFhO','tB3Dm7bNtOvSG8XHLJ4Ii','yJkqLlnQTJEgN0Ieh3Pdo','maybe');
INSERT INTO "votes" VALUES('ZVU_2WLtjwtL9bGct2Gxm','LJKLD1XNVhH3FAgfRl1cs','yJkqLlnQTJEgN0Ieh3Pdo','interested');
INSERT INTO "votes" VALUES('wk3p0koRhFLe-tu2KT-nB','APGYl-HNkGgfFPbDUiuGE','yJkqLlnQTJEgN0Ieh3Pdo','maybe');
INSERT INTO "votes" VALUES('67C0T0SzoRMcW6g5EZ3QY','tzYNZbEJs2T89mFmYDtmU','yJkqLlnQTJEgN0Ieh3Pdo','maybe');
INSERT INTO "votes" VALUES('jLf5GJfW3Y4QB24oUXsLK','NEO-hXGvnr9_YtChw0BMp','yJkqLlnQTJEgN0Ieh3Pdo','skip');
INSERT INTO "votes" VALUES('ZnNVsY0bs3yeFPPskv6D7','KHycvT0s9i_D_N4RSGkkG','yJkqLlnQTJEgN0Ieh3Pdo','maybe');
INSERT INTO "votes" VALUES('jv3KJAuTotf-zSNjVjrmF','UfZEAxwaCGABP3uSoX02x','yJkqLlnQTJEgN0Ieh3Pdo','maybe');
INSERT INTO "votes" VALUES('5MjFCrpYhzDnwykQzjh9l','USTAU0AESFmFvnSSzJr09','yJkqLlnQTJEgN0Ieh3Pdo','skip');
INSERT INTO "votes" VALUES('6ucCpIgArb6hS1Sq5cMx2','4yLXCAKvq-eCeCakxFHvz','yJkqLlnQTJEgN0Ieh3Pdo','maybe');
INSERT INTO "votes" VALUES('tOzdByH1aGVxG40NjVfSy','4fLmpvQT88UhOsrRAWS5D','4fGv9zDzPXyQpDe4jQ_70','interested');
INSERT INTO "votes" VALUES('bTHs4QuATPZ_XTu2acF6-','A0hMkVz45HY82W3j23WJv','4fGv9zDzPXyQpDe4jQ_70','maybe');
INSERT INTO "votes" VALUES('K9zhFtx3zoANyki3QnQXV','NEO-hXGvnr9_YtChw0BMp','4fGv9zDzPXyQpDe4jQ_70','interested');
INSERT INTO "votes" VALUES('QECKgQAIEFM4bx9L60SjS','1uyucrC3EfRXPaFQ4tpDV','4fGv9zDzPXyQpDe4jQ_70','maybe');
INSERT INTO "votes" VALUES('p1oQ7MHzo9EXbMp4rPtZX','VJbnMUxmLr_7S3P-wsHM5','4fGv9zDzPXyQpDe4jQ_70','maybe');
INSERT INTO "votes" VALUES('K42moO-4_FH4mQjrucddv','hMGUiisoVi0u8ROgMh7VQ','4fGv9zDzPXyQpDe4jQ_70','interested');
INSERT INTO "votes" VALUES('8zMToTewdIY-p8bgeStFZ','KHycvT0s9i_D_N4RSGkkG','4fGv9zDzPXyQpDe4jQ_70','interested');
INSERT INTO "votes" VALUES('LxsDZ6KDqmR8W2zvcO9Ir','UfZEAxwaCGABP3uSoX02x','4fGv9zDzPXyQpDe4jQ_70','interested');
INSERT INTO "votes" VALUES('9U9bxtmQBR1x2dxynpRUy','DlWOX1mwcduc7Coh1Z9K-','4fGv9zDzPXyQpDe4jQ_70','skip');
INSERT INTO "votes" VALUES('mN3mvASuBtxSm2bC-iuht','tb1yhmlCuIFPd3lqXQp4c','BZ23uqNMkLDZ2rK-GsStj','interested');
INSERT INTO "votes" VALUES('mpVndvTa9TJkD67tF2KMx','4fLmpvQT88UhOsrRAWS5D','BZ23uqNMkLDZ2rK-GsStj','skip');
INSERT INTO "votes" VALUES('Uk1IknPV5NLrg7YLARgWP','VJbnMUxmLr_7S3P-wsHM5','BZ23uqNMkLDZ2rK-GsStj','interested');
INSERT INTO "votes" VALUES('KvXix7K_dKJqH13pTgUOt','hMGUiisoVi0u8ROgMh7VQ','BZ23uqNMkLDZ2rK-GsStj','maybe');
INSERT INTO "votes" VALUES('ps3xVAIkdDXNRxWBZ_nux','4yLXCAKvq-eCeCakxFHvz','BZ23uqNMkLDZ2rK-GsStj','interested');
INSERT INTO "votes" VALUES('sBNYbVi7iGicUdVW0NI_c','tb1yhmlCuIFPd3lqXQp4c','xzM-HYQWQnnH0w2-UQQc4','interested');
INSERT INTO "votes" VALUES('yJ7TZviVha-AQZTzGoYYx','LJKLD1XNVhH3FAgfRl1cs','xzM-HYQWQnnH0w2-UQQc4','interested');
INSERT INTO "votes" VALUES('e4J5LwtTyRcqOulb-Ydfm','tzYNZbEJs2T89mFmYDtmU','xzM-HYQWQnnH0w2-UQQc4','skip');
INSERT INTO "votes" VALUES('jI-8q8wVDtLQ0FjsZbhry','A0hMkVz45HY82W3j23WJv','xzM-HYQWQnnH0w2-UQQc4','maybe');
INSERT INTO "votes" VALUES('U9xx0-umHMuFXlIOVkc84','NEO-hXGvnr9_YtChw0BMp','xzM-HYQWQnnH0w2-UQQc4','maybe');
INSERT INTO "votes" VALUES('8OMQfZGUN28fpaGCatl96','bC661ktUXlLCq0QZc621U','xzM-HYQWQnnH0w2-UQQc4','interested');
INSERT INTO "votes" VALUES('6ErfcRna9TMwQHMjQzssd','hMGUiisoVi0u8ROgMh7VQ','xzM-HYQWQnnH0w2-UQQc4','interested');
INSERT INTO "votes" VALUES('xJqw8mIlwKiLm_OEj-aJf','tB3Dm7bNtOvSG8XHLJ4Ii','7n9bYYbbKJ086SrolrJqU','maybe');
INSERT INTO "votes" VALUES('qnogxMcJvuYeDmbEBFSI_','APGYl-HNkGgfFPbDUiuGE','7n9bYYbbKJ086SrolrJqU','interested');
INSERT INTO "votes" VALUES('JsAfRvLa-KoAa51Ft_zwt','tzYNZbEJs2T89mFmYDtmU','7n9bYYbbKJ086SrolrJqU','interested');
INSERT INTO "votes" VALUES('1Ak_ESlOCkJM1HGUANBrH','NEO-hXGvnr9_YtChw0BMp','7n9bYYbbKJ086SrolrJqU','interested');
INSERT INTO "votes" VALUES('urh6hHvWzl1_GncsX_icg','1uyucrC3EfRXPaFQ4tpDV','7n9bYYbbKJ086SrolrJqU','maybe');
INSERT INTO "votes" VALUES('kwgQM9rWiIJwKcIOe5V1f','VJbnMUxmLr_7S3P-wsHM5','7n9bYYbbKJ086SrolrJqU','interested');
INSERT INTO "votes" VALUES('ikvCFVFku_wIudEdTxR1l','OmJar4wvwmDV-T8UAolBU','7n9bYYbbKJ086SrolrJqU','skip');
INSERT INTO "votes" VALUES('U8DDEJb-SXpdBC-ZWI2gb','w6Y1RxMNOYlJDu94vQ0CI','7n9bYYbbKJ086SrolrJqU','maybe');
INSERT INTO "votes" VALUES('qsD44m_Bufmh3GllYXE99','UfZEAxwaCGABP3uSoX02x','7n9bYYbbKJ086SrolrJqU','interested');
INSERT INTO "votes" VALUES('tQl3XQzn0Lt1p5LImzEbv','DlWOX1mwcduc7Coh1Z9K-','7n9bYYbbKJ086SrolrJqU','interested');
INSERT INTO "votes" VALUES('7a72pFMGRirThaHc9wC8O','VJbnMUxmLr_7S3P-wsHM5','mURayqs3bqWVDMphcHHYE','skip');
INSERT INTO "votes" VALUES('Ykkj9BZG7iI1jbMvKp8pU','OmJar4wvwmDV-T8UAolBU','mURayqs3bqWVDMphcHHYE','interested');
INSERT INTO "votes" VALUES('jsw8vcjxcxvNy5DF0EU8h','bC661ktUXlLCq0QZc621U','mURayqs3bqWVDMphcHHYE','skip');
INSERT INTO "votes" VALUES('8CIyxV_lk5pPsZPP_nnxM','w6Y1RxMNOYlJDu94vQ0CI','mURayqs3bqWVDMphcHHYE','maybe');
INSERT INTO "votes" VALUES('Bv7GM8EEkj1R_6uSsVn3N','KHycvT0s9i_D_N4RSGkkG','mURayqs3bqWVDMphcHHYE','maybe');
INSERT INTO "votes" VALUES('3Xgog2wzI-E1AHMMTV2yI','USTAU0AESFmFvnSSzJr09','mURayqs3bqWVDMphcHHYE','skip');
INSERT INTO "votes" VALUES('ps_529W25_6PaCAK_C225','DlWOX1mwcduc7Coh1Z9K-','mURayqs3bqWVDMphcHHYE','maybe');
INSERT INTO "votes" VALUES('7LNpyAufciYpmzhEmrax0','4fLmpvQT88UhOsrRAWS5D','KMth5PQ150oKCinadAETH','maybe');
INSERT INTO "votes" VALUES('1v0v2zOPKBeat69Ys_lxW','LJKLD1XNVhH3FAgfRl1cs','KMth5PQ150oKCinadAETH','interested');
INSERT INTO "votes" VALUES('rYTLAsuxoHel4m1Z_BAT8','APGYl-HNkGgfFPbDUiuGE','KMth5PQ150oKCinadAETH','interested');
INSERT INTO "votes" VALUES('rn0rqKixSpnRewIAORQLk','A0hMkVz45HY82W3j23WJv','KMth5PQ150oKCinadAETH','maybe');
INSERT INTO "votes" VALUES('BO3PxlepcgamJJD8gIzx4','NEO-hXGvnr9_YtChw0BMp','KMth5PQ150oKCinadAETH','maybe');
INSERT INTO "votes" VALUES('iuEvpDaJ_H8yz9Pdryjd8','VJbnMUxmLr_7S3P-wsHM5','KMth5PQ150oKCinadAETH','maybe');
INSERT INTO "votes" VALUES('18UmZyWzutVjArYF8Jtnb','bC661ktUXlLCq0QZc621U','KMth5PQ150oKCinadAETH','interested');
INSERT INTO "votes" VALUES('nXyUzCMQnMnj2YNPwWoiZ','4yLXCAKvq-eCeCakxFHvz','KMth5PQ150oKCinadAETH','maybe');
INSERT INTO "votes" VALUES('Zu0OniOykRO2CvZ2eLNYi','tb1yhmlCuIFPd3lqXQp4c','KBxUc_Z-L8g-qCQ6dt58Q','maybe');
INSERT INTO "votes" VALUES('fqhltJQ8NRZTLyc9hOaUD','tB3Dm7bNtOvSG8XHLJ4Ii','KBxUc_Z-L8g-qCQ6dt58Q','maybe');
INSERT INTO "votes" VALUES('p81Ji95YA97dOn2SFHK6o','NEO-hXGvnr9_YtChw0BMp','KBxUc_Z-L8g-qCQ6dt58Q','interested');
INSERT INTO "votes" VALUES('IAbszOZ5KPtH9ro5U6dxw','OmJar4wvwmDV-T8UAolBU','KBxUc_Z-L8g-qCQ6dt58Q','maybe');
INSERT INTO "votes" VALUES('Uv2Km-HrP1c1Z9_NKM75P','bC661ktUXlLCq0QZc621U','KBxUc_Z-L8g-qCQ6dt58Q','maybe');
INSERT INTO "votes" VALUES('SB1miJf-fPrHzBXUi8z-W','USTAU0AESFmFvnSSzJr09','KBxUc_Z-L8g-qCQ6dt58Q','interested');
INSERT INTO "votes" VALUES('AWHepH0i_rSAh8k7SaTxv','DlWOX1mwcduc7Coh1Z9K-','KBxUc_Z-L8g-qCQ6dt58Q','interested');
INSERT INTO "votes" VALUES('758wM5tfjya95PNp2jDPS','LJKLD1XNVhH3FAgfRl1cs','wOarMxmCKkJt5mNNAtULo','skip');
INSERT INTO "votes" VALUES('xhkp1ZUvneiKLj-8jxoyJ','tzYNZbEJs2T89mFmYDtmU','wOarMxmCKkJt5mNNAtULo','maybe');
INSERT INTO "votes" VALUES('byW2D4IwkgSegp5Pas21Y','1uyucrC3EfRXPaFQ4tpDV','wOarMxmCKkJt5mNNAtULo','maybe');
INSERT INTO "votes" VALUES('GlzxqhdAYmID92Ija7DdK','OmJar4wvwmDV-T8UAolBU','wOarMxmCKkJt5mNNAtULo','interested');
INSERT INTO "votes" VALUES('IJNk7HStKcS20ntlpSKOB','w6Y1RxMNOYlJDu94vQ0CI','wOarMxmCKkJt5mNNAtULo','maybe');
INSERT INTO "votes" VALUES('yk2kocgcSQ15bm9o96qyh','UfZEAxwaCGABP3uSoX02x','wOarMxmCKkJt5mNNAtULo','skip');
INSERT INTO "votes" VALUES('vd_qd04JpQ6Rso5In5tNP','USTAU0AESFmFvnSSzJr09','wOarMxmCKkJt5mNNAtULo','skip');
INSERT INTO "votes" VALUES('jQskRSPgIxfGszKt8j8oM','4yLXCAKvq-eCeCakxFHvz','wOarMxmCKkJt5mNNAtULo','interested');
INSERT INTO "votes" VALUES('amEUSjsbmwd6bCJOgr0fM','DlWOX1mwcduc7Coh1Z9K-','wOarMxmCKkJt5mNNAtULo','maybe');
INSERT INTO "votes" VALUES('P-TTmTN2hZY5FYI8qQUEA','tb1yhmlCuIFPd3lqXQp4c','yjUc8mIHHHAPhmuZhFc9g','skip');
INSERT INTO "votes" VALUES('iJJ3vaw12IZYTUGy-lFYW','LJKLD1XNVhH3FAgfRl1cs','yjUc8mIHHHAPhmuZhFc9g','interested');
INSERT INTO "votes" VALUES('Z5EooRioqWcvS_9Jm2ubx','A0hMkVz45HY82W3j23WJv','yjUc8mIHHHAPhmuZhFc9g','skip');
INSERT INTO "votes" VALUES('FKhIH3h5sQYgDcXJkEeVz','1uyucrC3EfRXPaFQ4tpDV','yjUc8mIHHHAPhmuZhFc9g','interested');
INSERT INTO "votes" VALUES('_dTiIumKEEsWMw7nr7l88','OmJar4wvwmDV-T8UAolBU','yjUc8mIHHHAPhmuZhFc9g','maybe');
INSERT INTO "votes" VALUES('WnccM_ZIsUDD78Xhi8OSL','hMGUiisoVi0u8ROgMh7VQ','yjUc8mIHHHAPhmuZhFc9g','maybe');
INSERT INTO "votes" VALUES('b5RSr_jP-x14LENKjWi_U','KHycvT0s9i_D_N4RSGkkG','yjUc8mIHHHAPhmuZhFc9g','interested');
INSERT INTO "votes" VALUES('IooXAEDKTT715-2U1FALH','4yLXCAKvq-eCeCakxFHvz','yjUc8mIHHHAPhmuZhFc9g','interested');
INSERT INTO "votes" VALUES('1uaJEzyRbacU16tvIDqOj','tb1yhmlCuIFPd3lqXQp4c','BvX0eMk9GexWC0a8pVXXD','skip');
INSERT INTO "votes" VALUES('6zSMxOtMVnMYivCLxVe4G','4fLmpvQT88UhOsrRAWS5D','BvX0eMk9GexWC0a8pVXXD','interested');
INSERT INTO "votes" VALUES('iGxChcIsEqgw7P8AYxhAq','VJbnMUxmLr_7S3P-wsHM5','BvX0eMk9GexWC0a8pVXXD','interested');
INSERT INTO "votes" VALUES('TWWLREDs--xJhNTsdP6xu','bC661ktUXlLCq0QZc621U','BvX0eMk9GexWC0a8pVXXD','skip');
INSERT INTO "votes" VALUES('240zo-OfEjZFGJ8-eemED','w6Y1RxMNOYlJDu94vQ0CI','BvX0eMk9GexWC0a8pVXXD','interested');
INSERT INTO "votes" VALUES('mUHKDyG_DFRAvtzuLqUK0','KHycvT0s9i_D_N4RSGkkG','BvX0eMk9GexWC0a8pVXXD','skip');
INSERT INTO "votes" VALUES('o795yTFK7TIX7Vprn3wKO','4yLXCAKvq-eCeCakxFHvz','BvX0eMk9GexWC0a8pVXXD','interested');
INSERT INTO "votes" VALUES('FJva8GRfPPouDNB7WLoEM','DlWOX1mwcduc7Coh1Z9K-','BvX0eMk9GexWC0a8pVXXD','interested');
INSERT INTO "votes" VALUES('wClyqrS83E-L3AeJyPwUp','tB3Dm7bNtOvSG8XHLJ4Ii','pkFEiBJvjuE-VnVLNDvSF','maybe');
INSERT INTO "votes" VALUES('reJP67s80cDCJp7tmvjck','4fLmpvQT88UhOsrRAWS5D','pkFEiBJvjuE-VnVLNDvSF','interested');
INSERT INTO "votes" VALUES('x--J7L46vsYXuhuB8bdY2','LJKLD1XNVhH3FAgfRl1cs','pkFEiBJvjuE-VnVLNDvSF','interested');
INSERT INTO "votes" VALUES('rRox4P65j-DiJv7BZRjKA','tzYNZbEJs2T89mFmYDtmU','pkFEiBJvjuE-VnVLNDvSF','skip');
INSERT INTO "votes" VALUES('AaVV602RWOXyg3lW90lTK','1uyucrC3EfRXPaFQ4tpDV','pkFEiBJvjuE-VnVLNDvSF','maybe');
INSERT INTO "votes" VALUES('Ucm0Yz6mWxUGlVnyVSb6b','VJbnMUxmLr_7S3P-wsHM5','pkFEiBJvjuE-VnVLNDvSF','maybe');
INSERT INTO "votes" VALUES('rzDg5z0FMpWnYdcDs_YxL','OmJar4wvwmDV-T8UAolBU','pkFEiBJvjuE-VnVLNDvSF','interested');
INSERT INTO "votes" VALUES('qA4UG0gcblCKk0_R_lmSC','DlWOX1mwcduc7Coh1Z9K-','pkFEiBJvjuE-VnVLNDvSF','skip');
CREATE TABLE "events" (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`slug` text NOT NULL,
	`description` text DEFAULT '' NOT NULL,
	`website` text DEFAULT '' NOT NULL,
	`proposal_phase_start` text,
	`proposal_phase_end` text,
	`voting_phase_start` text,
	`voting_phase_end` text,
	`scheduling_phase_start` text,
	`scheduling_phase_end` text,
	`max_session_duration` integer DEFAULT 120 NOT NULL,
	`break_minutes` integer DEFAULT 10 NOT NULL,
	`timezone` text DEFAULT 'UTC' NOT NULL,
	`icon` text
, `slot_increment_minutes` integer DEFAULT 30 NOT NULL, `rsvp_capacity_hard_limit` integer DEFAULT false NOT NULL, `meetings_enabled` integer DEFAULT false NOT NULL, `max_open_meeting_requests` integer DEFAULT 5 NOT NULL, `version` integer DEFAULT 1 NOT NULL, `identity_mode` text DEFAULT 'open' NOT NULL, `proposal_help` text DEFAULT '' NOT NULL, `read_access` text DEFAULT 'public' NOT NULL, `link_token` text DEFAULT '' NOT NULL, `kiosk_token` text DEFAULT '' NOT NULL, `proxy_joins` integer DEFAULT false NOT NULL, `break_placement` text DEFAULT 'before' NOT NULL);
INSERT INTO "events" VALUES('TJSQFpy1wN-9VagRiHCmw','Hackathon','Hackathon','Dev Week ends with three days of building things together, right after the Open Source Summit. Bring a project that needs hands or an idea you want to try; the programme is whatever attendees propose.','https://devweek.example.com/hackathon','2026-12-10T06:16:42.446Z','2026-12-24T06:16:42.446Z','2026-12-24T06:16:42.446Z','2026-12-31T06:16:42.446Z','2026-12-31T06:16:42.446Z','2027-01-09T17:00:00.000Z',120,10,'Europe/Berlin','WrenchIcon',30,0,1,5,1,'open','','public','615cc24778661dfae4d074acf6163f68','1b2cdceb739635feecf0d8b2fe1e70a3',0,'before');
INSERT INTO "events" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','Open Source Summit','Open-Source-Summit','The middle of Dev Week: three days on **maintaining, funding and growing open source projects**, starting the morning after the Web Unconference party. Vote for the sessions you want to see, and find travel tips on the [Dev Week website](https://devweek.example.com).','https://devweek.example.com/open-source-summit','2026-11-26T06:16:42.446Z','2026-12-10T06:16:42.446Z','2026-12-10T06:16:42.446Z','2026-12-24T06:16:42.446Z','2026-12-24T06:16:42.446Z','2027-01-06T17:00:00.000Z',120,10,'Europe/Berlin','UserGroupIcon',30,0,1,5,1,'open','','public','33ef7d9b4456d695d311c82b8519e3be','ada5a4bdcdcb48c5b3578a974dc8fbee',0,'before');
INSERT INTO "events" VALUES('qSMG7pCQ91qQ2VfZblwK7','Web Unconference','Web-Unconference','Dev Week opens with three days of talks, workshops and hallway conversations about building for the web, ending with a party on the last night. The Open Source Summit and the Hackathon follow at the same venue.

### Quick links

- [Venue map](https://devweek.example.com/map)
- [Code of conduct](https://devweek.example.com/coc)','https://devweek.example.com/web-unconference','2026-11-12T06:16:42.446Z','2026-11-26T06:16:42.446Z','2026-11-26T06:16:42.446Z','2026-12-10T06:16:42.446Z','2026-12-10T06:16:42.446Z','2027-01-03T02:00:00.000Z',120,10,'Europe/Berlin','GlobeAltIcon',30,0,1,5,1,'open','','public','bb93399dd4a6733ef9b794b19a09dab5','78c4a827596bbeb0eec892ba9117eb73',0,'before');
CREATE TABLE "sessions" (
	`id` text PRIMARY KEY NOT NULL,
	`title` text NOT NULL,
	`description` text DEFAULT '' NOT NULL,
	`start_time` text,
	`end_time` text,
	`capacity` integer DEFAULT 0 NOT NULL,
	`admin_managed` integer DEFAULT true NOT NULL,
	`blocker` integer DEFAULT false NOT NULL,
	`closed` integer DEFAULT false NOT NULL,
	`proposal_id` text,
	`event_id` text NOT NULL, `attendee_count` integer, `version` integer DEFAULT 1 NOT NULL,
	FOREIGN KEY (`proposal_id`) REFERENCES `session_proposals`(`id`) ON UPDATE no action ON DELETE set null,
	FOREIGN KEY (`event_id`) REFERENCES `events`(`id`) ON UPDATE no action ON DELETE cascade
);
INSERT INTO "sessions" VALUES('YApltS_K_RSESOUwxyvU-','Opening Keynote - Hackathon','Welcome to Hackathon','2027-01-07T08:00:00.000Z','2027-01-07T09:30:00.000Z',100,1,0,0,NULL,'TJSQFpy1wN-9VagRiHCmw',NULL,1);
INSERT INTO "sessions" VALUES('qRYjL2L4r0y-dPW5biEFm','Lunch Break','','2027-01-07T11:30:00.000Z','2027-01-07T13:00:00.000Z',0,1,1,0,NULL,'TJSQFpy1wN-9VagRiHCmw',NULL,1);
INSERT INTO "sessions" VALUES('Lbm-OUGh-Uf1KVZiQmhoF','Lunch Break','','2027-01-08T11:30:00.000Z','2027-01-08T13:00:00.000Z',0,1,1,0,NULL,'TJSQFpy1wN-9VagRiHCmw',NULL,1);
INSERT INTO "sessions" VALUES('CDdT9ykZ-6HlHhqsSBfg5','Lunch Break','','2027-01-09T11:30:00.000Z','2027-01-09T13:00:00.000Z',0,1,1,0,NULL,'TJSQFpy1wN-9VagRiHCmw',NULL,1);
INSERT INTO "sessions" VALUES('Vjlz0WIwPIjBV7-Jc0NNx','Opening Keynote - Open Source Summit','Welcome to Open Source Summit','2027-01-04T08:00:00.000Z','2027-01-04T09:30:00.000Z',100,1,0,0,NULL,'mr0uNQ8bqaeVzhlPHpsZ7',NULL,1);
INSERT INTO "sessions" VALUES('8xUpy_6g3XwnFw4KGCTAC','Lunch Break','','2027-01-04T11:30:00.000Z','2027-01-04T13:00:00.000Z',0,1,1,0,NULL,'mr0uNQ8bqaeVzhlPHpsZ7',NULL,1);
INSERT INTO "sessions" VALUES('83q13ynfC75p_qTGo9Bg5','Lunch Break','','2027-01-05T11:30:00.000Z','2027-01-05T13:00:00.000Z',0,1,1,0,NULL,'mr0uNQ8bqaeVzhlPHpsZ7',NULL,1);
INSERT INTO "sessions" VALUES('tzDIaKrqPsjJsno81MuKz','Lunch Break','','2027-01-06T11:30:00.000Z','2027-01-06T13:00:00.000Z',0,1,1,0,NULL,'mr0uNQ8bqaeVzhlPHpsZ7',NULL,1);
INSERT INTO "sessions" VALUES('_oEXpSK8WmvrHHtLNmhj5','Opening Keynote - Web Unconference','Welcome to Web Unconference','2026-12-31T08:00:00.000Z','2026-12-31T09:30:00.000Z',100,1,0,0,NULL,'qSMG7pCQ91qQ2VfZblwK7',NULL,1);
INSERT INTO "sessions" VALUES('DWjJ61Z0pRekX7mRWx_7C','Lunch Break','','2026-12-31T11:30:00.000Z','2026-12-31T13:00:00.000Z',0,1,1,0,NULL,'qSMG7pCQ91qQ2VfZblwK7',NULL,1);
INSERT INTO "sessions" VALUES('WtcvL2ZgSBRK4L-iWc2OV','Lunch Break','','2027-01-01T11:30:00.000Z','2027-01-01T13:00:00.000Z',0,1,1,0,NULL,'qSMG7pCQ91qQ2VfZblwK7',NULL,1);
INSERT INTO "sessions" VALUES('ltWVTiRqlofprlc56eDLR','Lunch Break','','2027-01-02T11:30:00.000Z','2027-01-02T13:00:00.000Z',0,1,1,0,NULL,'qSMG7pCQ91qQ2VfZblwK7',NULL,1);
INSERT INTO "sessions" VALUES('IlqVbIyVPwUhszsalog6s','The Future of AI: Transforming Industries Through Machine Learning','Artificial Intelligence is reshaping every industry from healthcare to finance. In this comprehensive session, we''ll explore the current state of AI technology, emerging trends, and practical applications that are driving innovation.

## What you''ll learn

We''ll discuss real-world case studies, ethical considerations, and the skills needed to thrive in an AI-driven world. Whether you''re a beginner or experienced professional, you''ll gain valuable insights into how AI can transform your work and industry.

## Topics

- Natural language processing
- Computer vision
- Predictive analytics
- The intersection of AI with blockchain and IoT','2026-12-31T10:10:00.000Z','2026-12-31T11:00:00.000Z',100,0,0,0,'tB3Dm7bNtOvSG8XHLJ4Ii','qSMG7pCQ91qQ2VfZblwK7',NULL,1);
INSERT INTO "sessions" VALUES('Fhw9TS1EbHCVQevrcN9w8','Workshop: Hands-on Docker and Kubernetes','A practical workshop on containerization and orchestration. **Bring your laptop** and get ready to deploy!

Prerequisites:

- Docker installed and working (`docker run hello-world`)
- A free container registry account
- Basic command-line comfort','2026-12-31T10:10:00.000Z','2026-12-31T11:30:00.000Z',30,0,0,1,'4fLmpvQT88UhOsrRAWS5D','qSMG7pCQ91qQ2VfZblwK7',NULL,1);
INSERT INTO "sessions" VALUES('uSzijgidpQq7swXIuiY6r','Design Systems: Creating Consistency at Scale','Learn how to build and maintain design systems that scale across teams and products.','2026-12-31T13:10:00.000Z','2026-12-31T14:00:00.000Z',100,0,0,0,'LJKLD1XNVhH3FAgfRl1cs','qSMG7pCQ91qQ2VfZblwK7',NULL,1);
INSERT INTO "sessions" VALUES('-QsWLrr0NvewYJR1fbvoS','Open Source Sustainability: Funding and Community Building','The open source ecosystem faces sustainability challenges as projects grow in complexity and importance. This session examines successful funding models, from corporate sponsorship to foundation grants to innovative approaches like [GitHub Sponsors](https://github.com/sponsors).

We''ll discuss community building strategies, *maintainer burnout prevention*, and the economic realities of supporting critical infrastructure projects. Case studies will include successful projects that have achieved sustainable funding and community growth.','2026-12-31T13:10:00.000Z','2026-12-31T14:30:00.000Z',25,0,0,0,'hMGUiisoVi0u8ROgMh7VQ','qSMG7pCQ91qQ2VfZblwK7',NULL,1);
INSERT INTO "sessions" VALUES('GFQAX0OhZJPLLm1wwL5t1','API Design: RESTful vs GraphQL vs gRPC','A comparative analysis of different API paradigms with practical examples and use cases.','2026-12-31T14:40:00.000Z','2026-12-31T15:30:00.000Z',30,0,0,0,'1uyucrC3EfRXPaFQ4tpDV','qSMG7pCQ91qQ2VfZblwK7',NULL,1);
INSERT INTO "sessions" VALUES('zGVrmxbjdGtzxDCWtYd2F','Building Scalable Web Applications with Modern React','Dive deep into the latest React patterns and best practices for building scalable applications. We''ll cover state management, performance optimization, and modern tooling.','2027-01-01T08:10:00.000Z','2027-01-01T09:00:00.000Z',100,0,0,0,'tb1yhmlCuIFPd3lqXQp4c','qSMG7pCQ91qQ2VfZblwK7',NULL,1);
INSERT INTO "sessions" VALUES('MHasdkQRf41KFX2D3rq5Y','The Psychology of User Experience: Understanding Human-Computer Interaction','User experience design is fundamentally about understanding human psychology and behavior. This session delves into cognitive psychology principles that drive effective UX design, including mental models, cognitive load theory, and decision-making processes.

We''ll explore how users actually interact with digital interfaces, common usability heuristics, and the science behind user research methods. Through interactive exercises and real-world examples, attendees will learn to apply psychological principles to create more intuitive and engaging user experiences.

Topics include attention and perception, memory limitations, emotional design, accessibility considerations, and cross-cultural UX patterns. Perfect for designers, developers, and product managers looking to create more human-centered digital products.','2027-01-01T09:10:00.000Z','2027-01-01T10:30:00.000Z',25,0,0,0,'VJbnMUxmLr_7S3P-wsHM5','qSMG7pCQ91qQ2VfZblwK7',NULL,1);
INSERT INTO "sessions" VALUES('ULwHm9-FpZEOiEZpKdi-r','Performance Optimization: Making Your Apps Lightning Fast','Techniques for optimizing web and mobile applications for speed and efficiency.','2027-01-01T09:40:00.000Z','2027-01-01T11:00:00.000Z',30,0,0,0,'bC661ktUXlLCq0QZc621U','qSMG7pCQ91qQ2VfZblwK7',NULL,1);
INSERT INTO "sessions" VALUES('en6ST4NWNAx7OF-_bBpJp','Machine Learning Ethics: Bias, Fairness, and Accountability','As machine learning systems become more prevalent in decision-making processes, ethical considerations become paramount. This session explores algorithmic bias, fairness metrics, and accountability frameworks.

We''ll examine real-world cases where ML systems have perpetuated or amplified societal biases, and discuss practical approaches for building more equitable AI systems. Topics include data bias, model interpretability, fairness-aware machine learning, and the legal and regulatory landscape surrounding AI ethics.','2027-01-01T13:10:00.000Z','2027-01-01T14:00:00.000Z',100,0,0,0,'KHycvT0s9i_D_N4RSGkkG','qSMG7pCQ91qQ2VfZblwK7',NULL,1);
INSERT INTO "sessions" VALUES('9wZFFrbCr5I1_ObblA0eD','Sustainable Software Development: Green Coding Practices','How to reduce the environmental impact of your code through efficient algorithms and sustainable practices.','2027-01-01T13:10:00.000Z','2027-01-01T14:00:00.000Z',25,0,0,0,'A0hMkVz45HY82W3j23WJv','qSMG7pCQ91qQ2VfZblwK7',NULL,1);
INSERT INTO "sessions" VALUES('Py8vSj1KeHIuzRPUr356X','Building Inclusive Tech Teams: Beyond Diversity Hiring','Creating truly inclusive environments requires more than diverse hiring. This session explores psychological safety, inclusive leadership, and systemic changes needed for equity in tech.

We''ll examine unconscious bias in technical interviews, the importance of sponsorship vs mentorship, and how to build cultures where everyone can thrive. Participants will leave with concrete strategies for fostering inclusion at every level of their organization.','2027-01-01T15:10:00.000Z','2027-01-01T16:00:00.000Z',100,0,0,0,'NEO-hXGvnr9_YtChw0BMp','qSMG7pCQ91qQ2VfZblwK7',NULL,1);
INSERT INTO "sessions" VALUES('rlmVJb-5gXg2KnzqaGK19','Hallway Track: CRDT Show & Tell','Impromptu session: I''ll demo a small real-time collaborative editor built on [CRDTs](https://crdt.tech) and we can poke at the edge cases together. Bring your laptop if you want to pair on it.

Added straight to the schedule because the hallway conversation got out of hand — *that''s what open scheduling is for!*','2027-01-01T15:10:00.000Z','2027-01-01T15:30:00.000Z',15,0,0,0,NULL,'qSMG7pCQ91qQ2VfZblwK7',NULL,1);
INSERT INTO "sessions" VALUES('ila3BRkIaYp3jSauqYXgn','Evening Wrap-up','Loose ends and goodbyes before dinner.','2027-01-01T16:40:00.000Z','2027-01-01T17:00:00.000Z',100,0,0,0,NULL,'qSMG7pCQ91qQ2VfZblwK7',NULL,1);
INSERT INTO "sessions" VALUES('Nqic1yNol0avvd-ldH3Uc','Microservices Architecture: Lessons from the Trenches','Real-world experiences with microservices: what works, what doesn''t, and when to avoid them entirely.','2027-01-02T08:10:00.000Z','2027-01-02T09:00:00.000Z',100,0,0,0,'tzYNZbEJs2T89mFmYDtmU','qSMG7pCQ91qQ2VfZblwK7',NULL,1);
INSERT INTO "sessions" VALUES('j7R1a7kLyAckvPof03SAF','Blockchain Beyond Cryptocurrency: Practical Applications','Exploring real-world blockchain applications in supply chain, healthcare, and digital identity.','2027-01-02T09:10:00.000Z','2027-01-02T10:00:00.000Z',30,0,0,0,'OmJar4wvwmDV-T8UAolBU','qSMG7pCQ91qQ2VfZblwK7',NULL,1);
INSERT INTO "sessions" VALUES('1l03J9APDyk5Ilby4f_eT','DevOps Culture: Breaking Down Silos','How to foster collaboration between development and operations teams for better software delivery.','2027-01-02T09:40:00.000Z','2027-01-02T10:30:00.000Z',25,0,0,0,'w6Y1RxMNOYlJDu94vQ0CI','qSMG7pCQ91qQ2VfZblwK7',NULL,1);
INSERT INTO "sessions" VALUES('pHAglshul5ckHsjgC4QFg','Cybersecurity in the Age of Remote Work: Protecting Your Digital Assets','The shift to remote work has fundamentally changed the cybersecurity landscape. Traditional perimeter-based security models are no longer sufficient when employees access company resources from home networks, coffee shops, and co-working spaces.

## Session outline

This session will provide a comprehensive overview of modern cybersecurity challenges and solutions. We''ll explore **zero-trust architecture**, endpoint protection strategies, and the human element of cybersecurity. Attendees will learn practical techniques for:

- Securing remote work environments
- Implementing multi-factor authentication
- Creating security awareness programs

We''ll also discuss emerging threats like sophisticated phishing attacks, ransomware targeting remote workers, and supply chain vulnerabilities. Real-world examples and case studies will illustrate both successful security implementations and costly breaches, providing actionable insights for organizations of all sizes.','2027-01-02T13:10:00.000Z','2027-01-02T14:00:00.000Z',100,0,0,0,'APGYl-HNkGgfFPbDUiuGE','qSMG7pCQ91qQ2VfZblwK7',NULL,1);
INSERT INTO "sessions" VALUES('nOPA4NQxslL-gNzkI2EFY','Closing Session & Farewell','Wrap-up of Web Unconference:

- Community announcements
- A look back at the highlights of the last three days
- Thank-yous to volunteers and speakers
- A preview of next year''s edition

We close with a group photo in front of the **Main Hall**.','2027-01-02T15:10:00.000Z','2027-01-02T16:00:00.000Z',100,1,0,0,NULL,'qSMG7pCQ91qQ2VfZblwK7',NULL,1);
CREATE TABLE `site_settings` (
	`id` text PRIMARY KEY NOT NULL,
	`title` text DEFAULT 'Example Conference Weekend' NOT NULL,
	`description` text DEFAULT 'Welcome! Browse the schedules for each event below.' NOT NULL,
	`map_image_url` text DEFAULT '' NOT NULL
, `proxy_enabled` integer DEFAULT false NOT NULL, `proxy_header` text DEFAULT 'X-Forwarded-Email' NOT NULL, `proxy_secret_hash` text, `proxy_addresses` text DEFAULT '[]' NOT NULL, `proxy_logout_url` text DEFAULT '' NOT NULL, `proxy_site_admins` integer DEFAULT false NOT NULL, `proxy_create_people` integer DEFAULT false NOT NULL, `proxy_name_header` text DEFAULT '' NOT NULL);
INSERT INTO "site_settings" VALUES('singleton','Dev Week','One week, one venue, three events: Web Unconference, Open Source Summit and Hackathon. Pick an event to see its proposals and schedule.','',0,'X-Forwarded-Email',NULL,'[]','',0,0,'');
CREATE TABLE `auth_codes` (
	`id` text PRIMARY KEY NOT NULL,
	`guest_id` text NOT NULL,
	`salt` text NOT NULL,
	`code_hash` text NOT NULL,
	`created_at` text NOT NULL,
	`expires_at` text NOT NULL,
	`attempts` integer DEFAULT 0 NOT NULL, `purpose` text DEFAULT 'login' NOT NULL,
	FOREIGN KEY (`guest_id`) REFERENCES `guests`(`id`) ON UPDATE no action ON DELETE cascade
);
CREATE TABLE `comments` (
	`id` text PRIMARY KEY NOT NULL,
	`author_id` text,
	`parent_id` text,
	`body` text NOT NULL,
	`deleted` integer DEFAULT false NOT NULL,
	`created_time` text NOT NULL,
	`edited_time` text,
	FOREIGN KEY (`author_id`) REFERENCES `guests`(`id`) ON UPDATE no action ON DELETE set null,
	FOREIGN KEY (`parent_id`) REFERENCES `comments`(`id`) ON UPDATE no action ON DELETE cascade
);
INSERT INTO "comments" VALUES('IUGxhxbuE_TFQ43JrDuKI',NULL,NULL,'',1,'2026-12-16T20:16:43.421Z',NULL);
INSERT INTO "comments" VALUES('NwNRYlQ_Zoq7YY_87-eZg','Ibd9CyIgcbBPPYGPI_rgK','IUGxhxbuE_TFQ43JrDuKI','Good question — no background needed, I''ll start from scratch.',0,'2026-12-16T21:16:43.422Z',NULL);
INSERT INTO "comments" VALUES('v7mwrFbpoZ_4WzNOMGRGj','X_NPDomP_Zslg5iyUJs9m','NwNRYlQ_Zoq7YY_87-eZg','Perfect, count me in.',0,'2026-12-16T22:16:43.422Z',NULL);
INSERT INTO "comments" VALUES('CcBZmXJWiouMph_9bu2wx','BSrY9UEkcxZIE8FBWwE1c',NULL,'Seconding the above — this is the session I''d most like to attend.',0,'2026-12-16T23:16:43.422Z',NULL);
INSERT INTO "comments" VALUES('GvUNrKDMMHpNfONNkupEQ','BSrY9UEkcxZIE8FBWwE1c',NULL,'How much background knowledge are you assuming? Asking for a friend who is me.',0,'2026-12-16T20:30:43.422Z',NULL);
INSERT INTO "comments" VALUES('VLi3aAdXs8QOXi4mQs2x-','GYw1V6BkLI2hSYck-tSwT',NULL,'Seconding the above — this is the session I''d most like to attend.',0,'2026-12-16T23:30:43.422Z',NULL);
INSERT INTO "comments" VALUES('6kACeWVXzjThDv08G40Mn','-fBX_k5XrRhC34ZkNM75j',NULL,'Could this be scheduled later in the day? It clashes with the workshop block.',0,'2026-12-16T20:44:43.422Z',NULL);
INSERT INTO "comments" VALUES('_qRwdD7hs_pnB9pLQ3RpI','rHCnnQdlYZb7G9fK1_Lfn','6kACeWVXzjThDv08G40Mn','Good question — no background needed, I''ll start from scratch.',0,'2026-12-16T21:44:43.422Z',NULL);
INSERT INTO "comments" VALUES('eZAfvYlxGJvkueILU8v9c','-fBX_k5XrRhC34ZkNM75j',NULL,'Would you be open to **co-hosting**? I''ve run something similar before.',0,'2026-12-16T20:58:43.422Z',NULL);
INSERT INTO "comments" VALUES('n_PlXDM0medCqMMqcuKgl','Ibd9CyIgcbBPPYGPI_rgK',NULL,'Really keen on this one — I''ve wanted to talk about it for ages.',0,'2026-12-16T20:16:43.422Z','2026-12-16T20:20:43.422Z');
INSERT INTO "comments" VALUES('7c2ameVXjTlEcdedoIfsU','XSPshEZ6ArEdGjiux2KtF','n_PlXDM0medCqMMqcuKgl','Good question — no background needed, I''ll start from scratch.',0,'2026-12-16T21:16:43.422Z',NULL);
INSERT INTO "comments" VALUES('9ThePx43sxjdN1g8u6adK','X_NPDomP_Zslg5iyUJs9m','7c2ameVXjTlEcdedoIfsU','Perfect, count me in.',0,'2026-12-16T22:16:43.422Z',NULL);
INSERT INTO "comments" VALUES('fbK109Slq7xoIu1QbeyXx','BSrY9UEkcxZIE8FBWwE1c',NULL,'Seconding the above — this is the session I''d most like to attend.',0,'2026-12-16T23:16:43.422Z',NULL);
INSERT INTO "comments" VALUES('f4XkmvJcrLVilSn3zk0Ya','X_NPDomP_Zslg5iyUJs9m',NULL,'How much background knowledge are you assuming? Asking for a friend who is me.',0,'2026-12-16T20:30:43.422Z',NULL);
INSERT INTO "comments" VALUES('8rrb57c5wAACTabR78V2B','Uhhj8ixIeF9Y_Dz2pGFF8',NULL,'How much background knowledge are you assuming? Asking for a friend who is me.',0,'2026-12-16T21:05:43.422Z',NULL);
INSERT INTO "comments" VALUES('GmEAtP5yuhr0ScQWaRFIv','_GmKYSIJISF4foTVJSBof','8rrb57c5wAACTabR78V2B','Later works for me. I''ll flag it when scheduling opens.',0,'2026-12-16T22:05:43.422Z',NULL);
INSERT INTO "comments" VALUES('OgdlwWJg0DC0NctU7sPFx','cHBGN_qN-ND2eT0w-AT4O','GmEAtP5yuhr0ScQWaRFIv','That makes sense, thanks for explaining!',0,'2026-12-16T23:05:43.422Z',NULL);
INSERT INTO "comments" VALUES('MaFBXqirSFsuF-144EdkS','XSPshEZ6ArEdGjiux2KtF',NULL,'Would you be open to **co-hosting**? I''ve run something similar before.',0,'2026-12-16T20:23:43.422Z',NULL);
INSERT INTO "comments" VALUES('L8MBuYCZaQC1XeG2K2HaE','BSrY9UEkcxZIE8FBWwE1c','MaFBXqirSFsuF-144EdkS','Yes please, drop me a message and we''ll plan it together.',0,'2026-12-16T21:23:43.422Z',NULL);
INSERT INTO "comments" VALUES('-rECqrGSPgZtUw2F0GcLM','GYw1V6BkLI2hSYck-tSwT',NULL,'Really keen on this one — I''ve wanted to talk about it for ages.',0,'2026-12-16T20:51:43.422Z','2026-12-16T20:55:43.422Z');
INSERT INTO "comments" VALUES('a4J7HRxFAWzYWQFkElTa8','8kxGaBDGIDf182n_zdpjU','-rECqrGSPgZtUw2F0GcLM','Yes please, drop me a message and we''ll plan it together.',0,'2026-12-16T21:51:43.422Z',NULL);
INSERT INTO "comments" VALUES('eM8rLi567vk4JMRoX9QVL','-fBX_k5XrRhC34ZkNM75j','a4J7HRxFAWzYWQFkElTa8','That makes sense, thanks for explaining!',0,'2026-12-16T22:51:43.422Z',NULL);
INSERT INTO "comments" VALUES('tt_uSfiyiSQA5mas8jtSI','-fBX_k5XrRhC34ZkNM75j',NULL,'Would you be open to **co-hosting**? I''ve run something similar before.',0,'2026-12-16T20:58:43.422Z',NULL);
INSERT INTO "comments" VALUES('T3gIeArZqGuxmK6gHDRmJ','KO_gt-EloHeTuSzM8E9f4','tt_uSfiyiSQA5mas8jtSI','I''d rather keep them separate, they go in quite different directions.',0,'2026-12-16T21:58:43.422Z',NULL);
INSERT INTO "comments" VALUES('qaaVA1WnWMocuI3A-VeQt','Uhhj8ixIeF9Y_Dz2pGFF8','T3gIeArZqGuxmK6gHDRmJ','Perfect, count me in.',0,'2026-12-16T22:58:43.422Z',NULL);
INSERT INTO "comments" VALUES('M5UibV55Cf-FvMn1x9hAy','_GmKYSIJISF4foTVJSBof',NULL,'Seconding the above — this is the session I''d most like to attend.',0,'2026-12-16T23:58:43.423Z',NULL);
INSERT INTO "comments" VALUES('jFqcZR2eyoZMsD-npX0bl','_GmKYSIJISF4foTVJSBof',NULL,'This overlaps a bit with the other proposal on the same topic — worth merging?',0,'2026-12-16T21:12:43.423Z',NULL);
INSERT INTO "comments" VALUES('Y2-DkhpYfPm174X4s69VX','n9YyeiaZO8dOXrw0twHet',NULL,'Really keen on this one — I''ve wanted to talk about it for ages.',0,'2026-12-16T21:26:43.423Z','2026-12-16T21:30:43.423Z');
INSERT INTO "comments" VALUES('4MNbaM95pCvFl5zlzI7Fl','n9YyeiaZO8dOXrw0twHet',NULL,'Would you be open to **co-hosting**? I''ve run something similar before.',0,'2026-12-16T21:33:43.423Z',NULL);
INSERT INTO "comments" VALUES('uuuCw__O1y9RmXcDypa-u','8ZvIzaxtqVZ-ZIX3tJvkl',NULL,'How much background knowledge are you assuming? Asking for a friend who is me.',0,'2026-12-16T21:40:43.423Z',NULL);
INSERT INTO "comments" VALUES('svKwOa0-i-2JCDjRz3GEK','KBxUc_Z-L8g-qCQ6dt58Q','uuuCw__O1y9RmXcDypa-u','Good question — no background needed, I''ll start from scratch.',0,'2026-12-16T22:40:43.423Z',NULL);
INSERT INTO "comments" VALUES('-weBhyNZXsPLTds7WDtS6','OLnjNXJ3TDcaT-sgt8YLr','svKwOa0-i-2JCDjRz3GEK','Perfect, count me in.',0,'2026-12-16T23:40:43.423Z',NULL);
INSERT INTO "comments" VALUES('dzxotCt4otVB98mtUXmLZ','qIQvsRT24_9hQ3BaxOvW9',NULL,'Really keen on this one — I''ve wanted to talk about it for ages.',0,'2026-12-16T22:01:43.423Z','2026-12-16T22:05:43.423Z');
INSERT INTO "comments" VALUES('YTujpRee01YkdCixfAecj','KMth5PQ150oKCinadAETH','dzxotCt4otVB98mtUXmLZ','Later works for me. I''ll flag it when scheduling opens.',0,'2026-12-16T23:01:43.423Z',NULL);
INSERT INTO "comments" VALUES('J-iGwYOYja7BjcmXHX6r9','W0TYmfMm6AvjO6yMwi_WA',NULL,'Seconding the above — this is the session I''d most like to attend.',0,'2026-12-17T01:01:43.423Z',NULL);
INSERT INTO "comments" VALUES('BQ6i4YIo0pMe_lAYC9iod','W0TYmfMm6AvjO6yMwi_WA',NULL,'How much background knowledge are you assuming? Asking for a friend who is me.',0,'2026-12-16T22:15:43.423Z',NULL);
INSERT INTO "comments" VALUES('XqXiPAhgVvDyDyg7QMAiE','Ck9MB_97Cn6vz7iqrwC0H',NULL,'This overlaps a bit with the other proposal on the same topic — worth merging?',0,'2026-12-16T22:22:43.423Z',NULL);
INSERT INTO "comments" VALUES('1nTCifcesS_RRNTvslkVC','BSrY9UEkcxZIE8FBWwE1c',NULL,'Who else is on the panel?',0,'2026-12-17T01:16:43.423Z',NULL);
INSERT INTO "comments" VALUES('pAoN9PCgUjMCjdF5DjiXL','rHCnnQdlYZb7G9fK1_Lfn','1nTCifcesS_RRNTvslkVC','I''d like to join.',0,'2026-12-17T02:16:43.423Z',NULL);
INSERT INTO "comments" VALUES('9XMX-3xfMTTluzSTbvIf_','GYw1V6BkLI2hSYck-tSwT','1nTCifcesS_RRNTvslkVC','So would I.',0,'2026-12-17T03:16:43.423Z',NULL);
CREATE TABLE `proposal_comments` (
	`comment_id` text PRIMARY KEY NOT NULL,
	`proposal_id` text NOT NULL,
	FOREIGN KEY (`comment_id`) REFERENCES `comments`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`proposal_id`) REFERENCES `session_proposals`(`id`) ON UPDATE no action ON DELETE cascade
);
INSERT INTO "proposal_comments" VALUES('IUGxhxbuE_TFQ43JrDuKI','YulqRQ4IZfXTNgkL88Hwc');
INSERT INTO "proposal_comments" VALUES('NwNRYlQ_Zoq7YY_87-eZg','YulqRQ4IZfXTNgkL88Hwc');
INSERT INTO "proposal_comments" VALUES('v7mwrFbpoZ_4WzNOMGRGj','YulqRQ4IZfXTNgkL88Hwc');
INSERT INTO "proposal_comments" VALUES('CcBZmXJWiouMph_9bu2wx','YulqRQ4IZfXTNgkL88Hwc');
INSERT INTO "proposal_comments" VALUES('GvUNrKDMMHpNfONNkupEQ','YfS9MW8tB66jvxzcQ5otX');
INSERT INTO "proposal_comments" VALUES('VLi3aAdXs8QOXi4mQs2x-','YfS9MW8tB66jvxzcQ5otX');
INSERT INTO "proposal_comments" VALUES('6kACeWVXzjThDv08G40Mn','rgeRxOZwa3P3a-ksfrEZ1');
INSERT INTO "proposal_comments" VALUES('_qRwdD7hs_pnB9pLQ3RpI','rgeRxOZwa3P3a-ksfrEZ1');
INSERT INTO "proposal_comments" VALUES('eZAfvYlxGJvkueILU8v9c','okbutrxpXjMCOMisdY41Z');
INSERT INTO "proposal_comments" VALUES('n_PlXDM0medCqMMqcuKgl','ddLCfOWYj5dTw_HPk3F-T');
INSERT INTO "proposal_comments" VALUES('7c2ameVXjTlEcdedoIfsU','ddLCfOWYj5dTw_HPk3F-T');
INSERT INTO "proposal_comments" VALUES('9ThePx43sxjdN1g8u6adK','ddLCfOWYj5dTw_HPk3F-T');
INSERT INTO "proposal_comments" VALUES('fbK109Slq7xoIu1QbeyXx','ddLCfOWYj5dTw_HPk3F-T');
INSERT INTO "proposal_comments" VALUES('f4XkmvJcrLVilSn3zk0Ya','i8Vu7BVooqmkVoakuaffa');
INSERT INTO "proposal_comments" VALUES('8rrb57c5wAACTabR78V2B','I95fl-z-TWfo2PJHURMQt');
INSERT INTO "proposal_comments" VALUES('GmEAtP5yuhr0ScQWaRFIv','I95fl-z-TWfo2PJHURMQt');
INSERT INTO "proposal_comments" VALUES('OgdlwWJg0DC0NctU7sPFx','I95fl-z-TWfo2PJHURMQt');
INSERT INTO "proposal_comments" VALUES('MaFBXqirSFsuF-144EdkS','tB3Dm7bNtOvSG8XHLJ4Ii');
INSERT INTO "proposal_comments" VALUES('L8MBuYCZaQC1XeG2K2HaE','tB3Dm7bNtOvSG8XHLJ4Ii');
INSERT INTO "proposal_comments" VALUES('-rECqrGSPgZtUw2F0GcLM','tzYNZbEJs2T89mFmYDtmU');
INSERT INTO "proposal_comments" VALUES('a4J7HRxFAWzYWQFkElTa8','tzYNZbEJs2T89mFmYDtmU');
INSERT INTO "proposal_comments" VALUES('eM8rLi567vk4JMRoX9QVL','tzYNZbEJs2T89mFmYDtmU');
INSERT INTO "proposal_comments" VALUES('tt_uSfiyiSQA5mas8jtSI','A0hMkVz45HY82W3j23WJv');
INSERT INTO "proposal_comments" VALUES('T3gIeArZqGuxmK6gHDRmJ','A0hMkVz45HY82W3j23WJv');
INSERT INTO "proposal_comments" VALUES('qaaVA1WnWMocuI3A-VeQt','A0hMkVz45HY82W3j23WJv');
INSERT INTO "proposal_comments" VALUES('M5UibV55Cf-FvMn1x9hAy','A0hMkVz45HY82W3j23WJv');
INSERT INTO "proposal_comments" VALUES('jFqcZR2eyoZMsD-npX0bl','1uyucrC3EfRXPaFQ4tpDV');
INSERT INTO "proposal_comments" VALUES('Y2-DkhpYfPm174X4s69VX','OmJar4wvwmDV-T8UAolBU');
INSERT INTO "proposal_comments" VALUES('4MNbaM95pCvFl5zlzI7Fl','bC661ktUXlLCq0QZc621U');
INSERT INTO "proposal_comments" VALUES('uuuCw__O1y9RmXcDypa-u','hMGUiisoVi0u8ROgMh7VQ');
INSERT INTO "proposal_comments" VALUES('svKwOa0-i-2JCDjRz3GEK','hMGUiisoVi0u8ROgMh7VQ');
INSERT INTO "proposal_comments" VALUES('-weBhyNZXsPLTds7WDtS6','hMGUiisoVi0u8ROgMh7VQ');
INSERT INTO "proposal_comments" VALUES('dzxotCt4otVB98mtUXmLZ','UfZEAxwaCGABP3uSoX02x');
INSERT INTO "proposal_comments" VALUES('YTujpRee01YkdCixfAecj','UfZEAxwaCGABP3uSoX02x');
INSERT INTO "proposal_comments" VALUES('J-iGwYOYja7BjcmXHX6r9','UfZEAxwaCGABP3uSoX02x');
INSERT INTO "proposal_comments" VALUES('BQ6i4YIo0pMe_lAYC9iod','4yLXCAKvq-eCeCakxFHvz');
INSERT INTO "proposal_comments" VALUES('XqXiPAhgVvDyDyg7QMAiE','DlWOX1mwcduc7Coh1Z9K-');
INSERT INTO "proposal_comments" VALUES('1nTCifcesS_RRNTvslkVC','xHCuklJ6VF04SgdSV-Tic');
INSERT INTO "proposal_comments" VALUES('pAoN9PCgUjMCjdF5DjiXL','xHCuklJ6VF04SgdSV-Tic');
INSERT INTO "proposal_comments" VALUES('9XMX-3xfMTTluzSTbvIf_','xHCuklJ6VF04SgdSV-Tic');
CREATE TABLE `comment_likes` (
	`comment_id` text NOT NULL,
	`guest_id` text NOT NULL,
	`created_time` text NOT NULL,
	PRIMARY KEY(`comment_id`, `guest_id`),
	FOREIGN KEY (`comment_id`) REFERENCES `comments`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`guest_id`) REFERENCES `guests`(`id`) ON UPDATE no action ON DELETE cascade
);
INSERT INTO "comment_likes" VALUES('NwNRYlQ_Zoq7YY_87-eZg','X_NPDomP_Zslg5iyUJs9m','2026-12-17T05:16:43.424Z');
INSERT INTO "comment_likes" VALUES('v7mwrFbpoZ_4WzNOMGRGj','BSrY9UEkcxZIE8FBWwE1c','2026-12-17T05:16:43.424Z');
INSERT INTO "comment_likes" VALUES('v7mwrFbpoZ_4WzNOMGRGj','rHCnnQdlYZb7G9fK1_Lfn','2026-12-17T05:15:43.424Z');
INSERT INTO "comment_likes" VALUES('v7mwrFbpoZ_4WzNOMGRGj','GYw1V6BkLI2hSYck-tSwT','2026-12-17T05:14:43.424Z');
INSERT INTO "comment_likes" VALUES('CcBZmXJWiouMph_9bu2wx','rHCnnQdlYZb7G9fK1_Lfn','2026-12-17T05:16:43.424Z');
INSERT INTO "comment_likes" VALUES('CcBZmXJWiouMph_9bu2wx','GYw1V6BkLI2hSYck-tSwT','2026-12-17T05:15:43.424Z');
INSERT INTO "comment_likes" VALUES('GvUNrKDMMHpNfONNkupEQ','GYw1V6BkLI2hSYck-tSwT','2026-12-17T05:16:43.424Z');
INSERT INTO "comment_likes" VALUES('GvUNrKDMMHpNfONNkupEQ','-fBX_k5XrRhC34ZkNM75j','2026-12-17T05:15:43.424Z');
INSERT INTO "comment_likes" VALUES('VLi3aAdXs8QOXi4mQs2x-','-fBX_k5XrRhC34ZkNM75j','2026-12-17T05:16:43.424Z');
INSERT INTO "comment_likes" VALUES('VLi3aAdXs8QOXi4mQs2x-','Uhhj8ixIeF9Y_Dz2pGFF8','2026-12-17T05:15:43.424Z');
INSERT INTO "comment_likes" VALUES('VLi3aAdXs8QOXi4mQs2x-','_GmKYSIJISF4foTVJSBof','2026-12-17T05:14:43.424Z');
INSERT INTO "comment_likes" VALUES('6kACeWVXzjThDv08G40Mn','Uhhj8ixIeF9Y_Dz2pGFF8','2026-12-17T05:16:43.424Z');
INSERT INTO "comment_likes" VALUES('_qRwdD7hs_pnB9pLQ3RpI','_GmKYSIJISF4foTVJSBof','2026-12-17T05:16:43.424Z');
INSERT INTO "comment_likes" VALUES('eZAfvYlxGJvkueILU8v9c','DoYUtQH20oljgJo5bivaE','2026-12-17T05:16:43.424Z');
INSERT INTO "comment_likes" VALUES('eZAfvYlxGJvkueILU8v9c','cHBGN_qN-ND2eT0w-AT4O','2026-12-17T05:15:43.424Z');
INSERT INTO "comment_likes" VALUES('n_PlXDM0medCqMMqcuKgl','cHBGN_qN-ND2eT0w-AT4O','2026-12-17T05:16:43.424Z');
INSERT INTO "comment_likes" VALUES('9ThePx43sxjdN1g8u6adK','8ZvIzaxtqVZ-ZIX3tJvkl','2026-12-17T05:16:43.424Z');
INSERT INTO "comment_likes" VALUES('9ThePx43sxjdN1g8u6adK','OLnjNXJ3TDcaT-sgt8YLr','2026-12-17T05:15:43.424Z');
INSERT INTO "comment_likes" VALUES('9ThePx43sxjdN1g8u6adK','SYc1V7FYFUVBg1VFbc3VC','2026-12-17T05:14:43.424Z');
INSERT INTO "comment_likes" VALUES('fbK109Slq7xoIu1QbeyXx','OLnjNXJ3TDcaT-sgt8YLr','2026-12-17T05:16:43.424Z');
INSERT INTO "comment_likes" VALUES('fbK109Slq7xoIu1QbeyXx','SYc1V7FYFUVBg1VFbc3VC','2026-12-17T05:15:43.424Z');
INSERT INTO "comment_likes" VALUES('f4XkmvJcrLVilSn3zk0Ya','SYc1V7FYFUVBg1VFbc3VC','2026-12-17T05:16:43.424Z');
INSERT INTO "comment_likes" VALUES('f4XkmvJcrLVilSn3zk0Ya','qIQvsRT24_9hQ3BaxOvW9','2026-12-17T05:15:43.424Z');
INSERT INTO "comment_likes" VALUES('f4XkmvJcrLVilSn3zk0Ya','HVazLUHSOShv-AIt8bClb','2026-12-17T05:14:43.424Z');
INSERT INTO "comment_likes" VALUES('8rrb57c5wAACTabR78V2B','qIQvsRT24_9hQ3BaxOvW9','2026-12-17T05:16:43.424Z');
INSERT INTO "comment_likes" VALUES('8rrb57c5wAACTabR78V2B','HVazLUHSOShv-AIt8bClb','2026-12-17T05:15:43.424Z');
INSERT INTO "comment_likes" VALUES('OgdlwWJg0DC0NctU7sPFx','W0TYmfMm6AvjO6yMwi_WA','2026-12-17T05:16:43.424Z');
INSERT INTO "comment_likes" VALUES('MaFBXqirSFsuF-144EdkS','Ck9MB_97Cn6vz7iqrwC0H','2026-12-17T05:16:43.424Z');
INSERT INTO "comment_likes" VALUES('MaFBXqirSFsuF-144EdkS','8kxGaBDGIDf182n_zdpjU','2026-12-17T05:15:43.424Z');
INSERT INTO "comment_likes" VALUES('MaFBXqirSFsuF-144EdkS','USzb5derH-afYF1aiK5FP','2026-12-17T05:14:43.424Z');
INSERT INTO "comment_likes" VALUES('L8MBuYCZaQC1XeG2K2HaE','8kxGaBDGIDf182n_zdpjU','2026-12-17T05:16:43.424Z');
INSERT INTO "comment_likes" VALUES('-rECqrGSPgZtUw2F0GcLM','USzb5derH-afYF1aiK5FP','2026-12-17T05:16:43.424Z');
INSERT INTO "comment_likes" VALUES('-rECqrGSPgZtUw2F0GcLM','KJLyTDyiMNjduLdyu_tq3','2026-12-17T05:15:43.424Z');
INSERT INTO "comment_likes" VALUES('-rECqrGSPgZtUw2F0GcLM','KO_gt-EloHeTuSzM8E9f4','2026-12-17T05:14:43.424Z');
INSERT INTO "comment_likes" VALUES('a4J7HRxFAWzYWQFkElTa8','KJLyTDyiMNjduLdyu_tq3','2026-12-17T05:16:43.424Z');
INSERT INTO "comment_likes" VALUES('a4J7HRxFAWzYWQFkElTa8','KO_gt-EloHeTuSzM8E9f4','2026-12-17T05:15:43.424Z');
INSERT INTO "comment_likes" VALUES('eM8rLi567vk4JMRoX9QVL','KO_gt-EloHeTuSzM8E9f4','2026-12-17T05:16:43.424Z');
INSERT INTO "comment_likes" VALUES('tt_uSfiyiSQA5mas8jtSI','VoniPKunQy6yVD3Is_tWy','2026-12-17T05:16:43.424Z');
INSERT INTO "comment_likes" VALUES('T3gIeArZqGuxmK6gHDRmJ','1PfhH4CZsXP0dWT4I8C7l','2026-12-17T05:16:43.424Z');
INSERT INTO "comment_likes" VALUES('qaaVA1WnWMocuI3A-VeQt','cta8BePVC0IMNlQglRtP3','2026-12-17T05:16:43.424Z');
INSERT INTO "comment_likes" VALUES('qaaVA1WnWMocuI3A-VeQt','L5bvB1Clw2aUDkC-1ZW7q','2026-12-17T05:15:43.424Z');
INSERT INTO "comment_likes" VALUES('qaaVA1WnWMocuI3A-VeQt','qwZrVLGY39oRNpaLI_b_W','2026-12-17T05:14:43.424Z');
INSERT INTO "comment_likes" VALUES('M5UibV55Cf-FvMn1x9hAy','L5bvB1Clw2aUDkC-1ZW7q','2026-12-17T05:16:43.424Z');
INSERT INTO "comment_likes" VALUES('M5UibV55Cf-FvMn1x9hAy','qwZrVLGY39oRNpaLI_b_W','2026-12-17T05:15:43.424Z');
INSERT INTO "comment_likes" VALUES('jFqcZR2eyoZMsD-npX0bl','qwZrVLGY39oRNpaLI_b_W','2026-12-17T05:16:43.424Z');
INSERT INTO "comment_likes" VALUES('jFqcZR2eyoZMsD-npX0bl','yJkqLlnQTJEgN0Ieh3Pdo','2026-12-17T05:15:43.424Z');
INSERT INTO "comment_likes" VALUES('jFqcZR2eyoZMsD-npX0bl','4fGv9zDzPXyQpDe4jQ_70','2026-12-17T05:14:43.424Z');
INSERT INTO "comment_likes" VALUES('Y2-DkhpYfPm174X4s69VX','yJkqLlnQTJEgN0Ieh3Pdo','2026-12-17T05:16:43.424Z');
INSERT INTO "comment_likes" VALUES('dzxotCt4otVB98mtUXmLZ','mURayqs3bqWVDMphcHHYE','2026-12-17T05:16:43.424Z');
INSERT INTO "comment_likes" VALUES('YTujpRee01YkdCixfAecj','mURayqs3bqWVDMphcHHYE','2026-12-17T05:16:43.424Z');
INSERT INTO "comment_likes" VALUES('YTujpRee01YkdCixfAecj','KBxUc_Z-L8g-qCQ6dt58Q','2026-12-17T05:15:43.424Z');
INSERT INTO "comment_likes" VALUES('J-iGwYOYja7BjcmXHX6r9','KBxUc_Z-L8g-qCQ6dt58Q','2026-12-17T05:16:43.424Z');
INSERT INTO "comment_likes" VALUES('BQ6i4YIo0pMe_lAYC9iod','wOarMxmCKkJt5mNNAtULo','2026-12-17T05:16:43.424Z');
INSERT INTO "comment_likes" VALUES('1nTCifcesS_RRNTvslkVC','BvX0eMk9GexWC0a8pVXXD','2026-12-17T05:16:43.424Z');
INSERT INTO "comment_likes" VALUES('1nTCifcesS_RRNTvslkVC','pkFEiBJvjuE-VnVLNDvSF','2026-12-17T05:15:43.424Z');
INSERT INTO "comment_likes" VALUES('1nTCifcesS_RRNTvslkVC','Ibd9CyIgcbBPPYGPI_rgK','2026-12-17T05:14:43.424Z');
INSERT INTO "comment_likes" VALUES('pAoN9PCgUjMCjdF5DjiXL','pkFEiBJvjuE-VnVLNDvSF','2026-12-17T05:16:43.424Z');
INSERT INTO "comment_likes" VALUES('9XMX-3xfMTTluzSTbvIf_','Ibd9CyIgcbBPPYGPI_rgK','2026-12-17T05:16:43.424Z');
INSERT INTO "comment_likes" VALUES('9XMX-3xfMTTluzSTbvIf_','XSPshEZ6ArEdGjiux2KtF','2026-12-17T05:15:43.424Z');
INSERT INTO "comment_likes" VALUES('9XMX-3xfMTTluzSTbvIf_','X_NPDomP_Zslg5iyUJs9m','2026-12-17T05:14:43.424Z');
CREATE TABLE `session_comments`
(
  `comment_id` text PRIMARY KEY NOT NULL,
  `session_id` text             NOT NULL,
  FOREIGN KEY (`comment_id`) REFERENCES `comments` (`id`) ON UPDATE no action ON DELETE cascade,
  FOREIGN KEY (`session_id`) REFERENCES `sessions` (`id`) ON UPDATE no action ON DELETE cascade
);
CREATE TABLE `meeting_availability` (
	`event_id` text NOT NULL,
	`guest_id` text NOT NULL,
	`slot_start` text NOT NULL,
	PRIMARY KEY(`event_id`, `guest_id`, `slot_start`),
	FOREIGN KEY (`event_id`) REFERENCES `events`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`guest_id`) REFERENCES `guests`(`id`) ON UPDATE no action ON DELETE cascade
);
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','Ibd9CyIgcbBPPYGPI_rgK','2027-01-07T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','BSrY9UEkcxZIE8FBWwE1c','2027-01-07T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','-fBX_k5XrRhC34ZkNM75j','2027-01-07T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','DoYUtQH20oljgJo5bivaE','2027-01-07T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','8ZvIzaxtqVZ-ZIX3tJvkl','2027-01-07T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','qIQvsRT24_9hQ3BaxOvW9','2027-01-07T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','Ck9MB_97Cn6vz7iqrwC0H','2027-01-07T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','KJLyTDyiMNjduLdyu_tq3','2027-01-07T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','1PfhH4CZsXP0dWT4I8C7l','2027-01-07T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','qwZrVLGY39oRNpaLI_b_W','2027-01-07T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','BZ23uqNMkLDZ2rK-GsStj','2027-01-07T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','mURayqs3bqWVDMphcHHYE','2027-01-07T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','wOarMxmCKkJt5mNNAtULo','2027-01-07T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','pkFEiBJvjuE-VnVLNDvSF','2027-01-07T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','Ibd9CyIgcbBPPYGPI_rgK','2027-01-07T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','BSrY9UEkcxZIE8FBWwE1c','2027-01-07T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','-fBX_k5XrRhC34ZkNM75j','2027-01-07T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','DoYUtQH20oljgJo5bivaE','2027-01-07T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','8ZvIzaxtqVZ-ZIX3tJvkl','2027-01-07T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','qIQvsRT24_9hQ3BaxOvW9','2027-01-07T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','Ck9MB_97Cn6vz7iqrwC0H','2027-01-07T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','KJLyTDyiMNjduLdyu_tq3','2027-01-07T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','1PfhH4CZsXP0dWT4I8C7l','2027-01-07T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','qwZrVLGY39oRNpaLI_b_W','2027-01-07T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','BZ23uqNMkLDZ2rK-GsStj','2027-01-07T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','mURayqs3bqWVDMphcHHYE','2027-01-07T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','wOarMxmCKkJt5mNNAtULo','2027-01-07T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','pkFEiBJvjuE-VnVLNDvSF','2027-01-07T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','Ibd9CyIgcbBPPYGPI_rgK','2027-01-07T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','BSrY9UEkcxZIE8FBWwE1c','2027-01-07T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','-fBX_k5XrRhC34ZkNM75j','2027-01-07T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','DoYUtQH20oljgJo5bivaE','2027-01-07T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','8ZvIzaxtqVZ-ZIX3tJvkl','2027-01-07T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','qIQvsRT24_9hQ3BaxOvW9','2027-01-07T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','Ck9MB_97Cn6vz7iqrwC0H','2027-01-07T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','KJLyTDyiMNjduLdyu_tq3','2027-01-07T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','1PfhH4CZsXP0dWT4I8C7l','2027-01-07T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','qwZrVLGY39oRNpaLI_b_W','2027-01-07T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','BZ23uqNMkLDZ2rK-GsStj','2027-01-07T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','mURayqs3bqWVDMphcHHYE','2027-01-07T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','wOarMxmCKkJt5mNNAtULo','2027-01-07T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','pkFEiBJvjuE-VnVLNDvSF','2027-01-07T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','Ibd9CyIgcbBPPYGPI_rgK','2027-01-07T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','BSrY9UEkcxZIE8FBWwE1c','2027-01-07T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','-fBX_k5XrRhC34ZkNM75j','2027-01-07T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','DoYUtQH20oljgJo5bivaE','2027-01-07T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','8ZvIzaxtqVZ-ZIX3tJvkl','2027-01-07T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','qIQvsRT24_9hQ3BaxOvW9','2027-01-07T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','Ck9MB_97Cn6vz7iqrwC0H','2027-01-07T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','KJLyTDyiMNjduLdyu_tq3','2027-01-07T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','1PfhH4CZsXP0dWT4I8C7l','2027-01-07T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','qwZrVLGY39oRNpaLI_b_W','2027-01-07T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','BZ23uqNMkLDZ2rK-GsStj','2027-01-07T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','mURayqs3bqWVDMphcHHYE','2027-01-07T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','wOarMxmCKkJt5mNNAtULo','2027-01-07T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','pkFEiBJvjuE-VnVLNDvSF','2027-01-07T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','Ibd9CyIgcbBPPYGPI_rgK','2027-01-07T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','BSrY9UEkcxZIE8FBWwE1c','2027-01-07T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','-fBX_k5XrRhC34ZkNM75j','2027-01-07T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','DoYUtQH20oljgJo5bivaE','2027-01-07T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','8ZvIzaxtqVZ-ZIX3tJvkl','2027-01-07T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','qIQvsRT24_9hQ3BaxOvW9','2027-01-07T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','Ck9MB_97Cn6vz7iqrwC0H','2027-01-07T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','KJLyTDyiMNjduLdyu_tq3','2027-01-07T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','1PfhH4CZsXP0dWT4I8C7l','2027-01-07T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','qwZrVLGY39oRNpaLI_b_W','2027-01-07T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','BZ23uqNMkLDZ2rK-GsStj','2027-01-07T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','mURayqs3bqWVDMphcHHYE','2027-01-07T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','wOarMxmCKkJt5mNNAtULo','2027-01-07T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','pkFEiBJvjuE-VnVLNDvSF','2027-01-07T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','Ibd9CyIgcbBPPYGPI_rgK','2027-01-07T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','BSrY9UEkcxZIE8FBWwE1c','2027-01-07T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','-fBX_k5XrRhC34ZkNM75j','2027-01-07T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','DoYUtQH20oljgJo5bivaE','2027-01-07T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','8ZvIzaxtqVZ-ZIX3tJvkl','2027-01-07T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','qIQvsRT24_9hQ3BaxOvW9','2027-01-07T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','Ck9MB_97Cn6vz7iqrwC0H','2027-01-07T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','KJLyTDyiMNjduLdyu_tq3','2027-01-07T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','1PfhH4CZsXP0dWT4I8C7l','2027-01-07T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','qwZrVLGY39oRNpaLI_b_W','2027-01-07T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','BZ23uqNMkLDZ2rK-GsStj','2027-01-07T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','mURayqs3bqWVDMphcHHYE','2027-01-07T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','wOarMxmCKkJt5mNNAtULo','2027-01-07T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','pkFEiBJvjuE-VnVLNDvSF','2027-01-07T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','Ibd9CyIgcbBPPYGPI_rgK','2027-01-08T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','BSrY9UEkcxZIE8FBWwE1c','2027-01-08T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','-fBX_k5XrRhC34ZkNM75j','2027-01-08T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','DoYUtQH20oljgJo5bivaE','2027-01-08T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','8ZvIzaxtqVZ-ZIX3tJvkl','2027-01-08T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','qIQvsRT24_9hQ3BaxOvW9','2027-01-08T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','Ck9MB_97Cn6vz7iqrwC0H','2027-01-08T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','KJLyTDyiMNjduLdyu_tq3','2027-01-08T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','1PfhH4CZsXP0dWT4I8C7l','2027-01-08T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','qwZrVLGY39oRNpaLI_b_W','2027-01-08T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','BZ23uqNMkLDZ2rK-GsStj','2027-01-08T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','mURayqs3bqWVDMphcHHYE','2027-01-08T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','wOarMxmCKkJt5mNNAtULo','2027-01-08T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','pkFEiBJvjuE-VnVLNDvSF','2027-01-08T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','Ibd9CyIgcbBPPYGPI_rgK','2027-01-08T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','BSrY9UEkcxZIE8FBWwE1c','2027-01-08T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','-fBX_k5XrRhC34ZkNM75j','2027-01-08T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','DoYUtQH20oljgJo5bivaE','2027-01-08T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','8ZvIzaxtqVZ-ZIX3tJvkl','2027-01-08T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','qIQvsRT24_9hQ3BaxOvW9','2027-01-08T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','Ck9MB_97Cn6vz7iqrwC0H','2027-01-08T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','KJLyTDyiMNjduLdyu_tq3','2027-01-08T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','1PfhH4CZsXP0dWT4I8C7l','2027-01-08T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','qwZrVLGY39oRNpaLI_b_W','2027-01-08T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','BZ23uqNMkLDZ2rK-GsStj','2027-01-08T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','mURayqs3bqWVDMphcHHYE','2027-01-08T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','wOarMxmCKkJt5mNNAtULo','2027-01-08T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','pkFEiBJvjuE-VnVLNDvSF','2027-01-08T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','Ibd9CyIgcbBPPYGPI_rgK','2027-01-08T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','BSrY9UEkcxZIE8FBWwE1c','2027-01-08T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','-fBX_k5XrRhC34ZkNM75j','2027-01-08T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','DoYUtQH20oljgJo5bivaE','2027-01-08T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','8ZvIzaxtqVZ-ZIX3tJvkl','2027-01-08T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','qIQvsRT24_9hQ3BaxOvW9','2027-01-08T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','Ck9MB_97Cn6vz7iqrwC0H','2027-01-08T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','KJLyTDyiMNjduLdyu_tq3','2027-01-08T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','1PfhH4CZsXP0dWT4I8C7l','2027-01-08T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','qwZrVLGY39oRNpaLI_b_W','2027-01-08T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','BZ23uqNMkLDZ2rK-GsStj','2027-01-08T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','mURayqs3bqWVDMphcHHYE','2027-01-08T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','wOarMxmCKkJt5mNNAtULo','2027-01-08T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','pkFEiBJvjuE-VnVLNDvSF','2027-01-08T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','Ibd9CyIgcbBPPYGPI_rgK','2027-01-08T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','BSrY9UEkcxZIE8FBWwE1c','2027-01-08T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','-fBX_k5XrRhC34ZkNM75j','2027-01-08T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','DoYUtQH20oljgJo5bivaE','2027-01-08T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','8ZvIzaxtqVZ-ZIX3tJvkl','2027-01-08T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','qIQvsRT24_9hQ3BaxOvW9','2027-01-08T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','Ck9MB_97Cn6vz7iqrwC0H','2027-01-08T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','KJLyTDyiMNjduLdyu_tq3','2027-01-08T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','1PfhH4CZsXP0dWT4I8C7l','2027-01-08T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','qwZrVLGY39oRNpaLI_b_W','2027-01-08T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','BZ23uqNMkLDZ2rK-GsStj','2027-01-08T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','mURayqs3bqWVDMphcHHYE','2027-01-08T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','wOarMxmCKkJt5mNNAtULo','2027-01-08T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','pkFEiBJvjuE-VnVLNDvSF','2027-01-08T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','Ibd9CyIgcbBPPYGPI_rgK','2027-01-08T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','BSrY9UEkcxZIE8FBWwE1c','2027-01-08T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','-fBX_k5XrRhC34ZkNM75j','2027-01-08T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','DoYUtQH20oljgJo5bivaE','2027-01-08T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','8ZvIzaxtqVZ-ZIX3tJvkl','2027-01-08T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','qIQvsRT24_9hQ3BaxOvW9','2027-01-08T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','Ck9MB_97Cn6vz7iqrwC0H','2027-01-08T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','KJLyTDyiMNjduLdyu_tq3','2027-01-08T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','1PfhH4CZsXP0dWT4I8C7l','2027-01-08T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','qwZrVLGY39oRNpaLI_b_W','2027-01-08T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','BZ23uqNMkLDZ2rK-GsStj','2027-01-08T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','mURayqs3bqWVDMphcHHYE','2027-01-08T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','wOarMxmCKkJt5mNNAtULo','2027-01-08T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','pkFEiBJvjuE-VnVLNDvSF','2027-01-08T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','Ibd9CyIgcbBPPYGPI_rgK','2027-01-08T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','BSrY9UEkcxZIE8FBWwE1c','2027-01-08T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','-fBX_k5XrRhC34ZkNM75j','2027-01-08T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','DoYUtQH20oljgJo5bivaE','2027-01-08T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','8ZvIzaxtqVZ-ZIX3tJvkl','2027-01-08T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','qIQvsRT24_9hQ3BaxOvW9','2027-01-08T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','Ck9MB_97Cn6vz7iqrwC0H','2027-01-08T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','KJLyTDyiMNjduLdyu_tq3','2027-01-08T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','1PfhH4CZsXP0dWT4I8C7l','2027-01-08T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','qwZrVLGY39oRNpaLI_b_W','2027-01-08T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','BZ23uqNMkLDZ2rK-GsStj','2027-01-08T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','mURayqs3bqWVDMphcHHYE','2027-01-08T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','wOarMxmCKkJt5mNNAtULo','2027-01-08T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','pkFEiBJvjuE-VnVLNDvSF','2027-01-08T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','Ibd9CyIgcbBPPYGPI_rgK','2027-01-09T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','BSrY9UEkcxZIE8FBWwE1c','2027-01-09T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','-fBX_k5XrRhC34ZkNM75j','2027-01-09T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','DoYUtQH20oljgJo5bivaE','2027-01-09T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','8ZvIzaxtqVZ-ZIX3tJvkl','2027-01-09T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','qIQvsRT24_9hQ3BaxOvW9','2027-01-09T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','Ck9MB_97Cn6vz7iqrwC0H','2027-01-09T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','KJLyTDyiMNjduLdyu_tq3','2027-01-09T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','1PfhH4CZsXP0dWT4I8C7l','2027-01-09T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','qwZrVLGY39oRNpaLI_b_W','2027-01-09T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','BZ23uqNMkLDZ2rK-GsStj','2027-01-09T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','mURayqs3bqWVDMphcHHYE','2027-01-09T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','wOarMxmCKkJt5mNNAtULo','2027-01-09T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','pkFEiBJvjuE-VnVLNDvSF','2027-01-09T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','Ibd9CyIgcbBPPYGPI_rgK','2027-01-09T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','BSrY9UEkcxZIE8FBWwE1c','2027-01-09T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','-fBX_k5XrRhC34ZkNM75j','2027-01-09T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','DoYUtQH20oljgJo5bivaE','2027-01-09T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','8ZvIzaxtqVZ-ZIX3tJvkl','2027-01-09T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','qIQvsRT24_9hQ3BaxOvW9','2027-01-09T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','Ck9MB_97Cn6vz7iqrwC0H','2027-01-09T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','KJLyTDyiMNjduLdyu_tq3','2027-01-09T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','1PfhH4CZsXP0dWT4I8C7l','2027-01-09T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','qwZrVLGY39oRNpaLI_b_W','2027-01-09T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','BZ23uqNMkLDZ2rK-GsStj','2027-01-09T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','mURayqs3bqWVDMphcHHYE','2027-01-09T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','wOarMxmCKkJt5mNNAtULo','2027-01-09T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','pkFEiBJvjuE-VnVLNDvSF','2027-01-09T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','Ibd9CyIgcbBPPYGPI_rgK','2027-01-09T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','BSrY9UEkcxZIE8FBWwE1c','2027-01-09T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','-fBX_k5XrRhC34ZkNM75j','2027-01-09T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','DoYUtQH20oljgJo5bivaE','2027-01-09T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','8ZvIzaxtqVZ-ZIX3tJvkl','2027-01-09T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','qIQvsRT24_9hQ3BaxOvW9','2027-01-09T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','Ck9MB_97Cn6vz7iqrwC0H','2027-01-09T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','KJLyTDyiMNjduLdyu_tq3','2027-01-09T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','1PfhH4CZsXP0dWT4I8C7l','2027-01-09T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','qwZrVLGY39oRNpaLI_b_W','2027-01-09T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','BZ23uqNMkLDZ2rK-GsStj','2027-01-09T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','mURayqs3bqWVDMphcHHYE','2027-01-09T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','wOarMxmCKkJt5mNNAtULo','2027-01-09T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','pkFEiBJvjuE-VnVLNDvSF','2027-01-09T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','Ibd9CyIgcbBPPYGPI_rgK','2027-01-09T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','BSrY9UEkcxZIE8FBWwE1c','2027-01-09T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','-fBX_k5XrRhC34ZkNM75j','2027-01-09T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','DoYUtQH20oljgJo5bivaE','2027-01-09T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','8ZvIzaxtqVZ-ZIX3tJvkl','2027-01-09T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','qIQvsRT24_9hQ3BaxOvW9','2027-01-09T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','Ck9MB_97Cn6vz7iqrwC0H','2027-01-09T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','KJLyTDyiMNjduLdyu_tq3','2027-01-09T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','1PfhH4CZsXP0dWT4I8C7l','2027-01-09T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','qwZrVLGY39oRNpaLI_b_W','2027-01-09T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','BZ23uqNMkLDZ2rK-GsStj','2027-01-09T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','mURayqs3bqWVDMphcHHYE','2027-01-09T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','wOarMxmCKkJt5mNNAtULo','2027-01-09T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','pkFEiBJvjuE-VnVLNDvSF','2027-01-09T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','Ibd9CyIgcbBPPYGPI_rgK','2027-01-09T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','BSrY9UEkcxZIE8FBWwE1c','2027-01-09T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','-fBX_k5XrRhC34ZkNM75j','2027-01-09T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','DoYUtQH20oljgJo5bivaE','2027-01-09T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','8ZvIzaxtqVZ-ZIX3tJvkl','2027-01-09T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','qIQvsRT24_9hQ3BaxOvW9','2027-01-09T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','Ck9MB_97Cn6vz7iqrwC0H','2027-01-09T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','KJLyTDyiMNjduLdyu_tq3','2027-01-09T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','1PfhH4CZsXP0dWT4I8C7l','2027-01-09T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','qwZrVLGY39oRNpaLI_b_W','2027-01-09T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','BZ23uqNMkLDZ2rK-GsStj','2027-01-09T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','mURayqs3bqWVDMphcHHYE','2027-01-09T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','wOarMxmCKkJt5mNNAtULo','2027-01-09T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','pkFEiBJvjuE-VnVLNDvSF','2027-01-09T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','Ibd9CyIgcbBPPYGPI_rgK','2027-01-09T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','BSrY9UEkcxZIE8FBWwE1c','2027-01-09T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','-fBX_k5XrRhC34ZkNM75j','2027-01-09T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','DoYUtQH20oljgJo5bivaE','2027-01-09T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','8ZvIzaxtqVZ-ZIX3tJvkl','2027-01-09T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','qIQvsRT24_9hQ3BaxOvW9','2027-01-09T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','Ck9MB_97Cn6vz7iqrwC0H','2027-01-09T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','KJLyTDyiMNjduLdyu_tq3','2027-01-09T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','1PfhH4CZsXP0dWT4I8C7l','2027-01-09T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','qwZrVLGY39oRNpaLI_b_W','2027-01-09T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','BZ23uqNMkLDZ2rK-GsStj','2027-01-09T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','mURayqs3bqWVDMphcHHYE','2027-01-09T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','wOarMxmCKkJt5mNNAtULo','2027-01-09T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('TJSQFpy1wN-9VagRiHCmw','pkFEiBJvjuE-VnVLNDvSF','2027-01-09T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','Ibd9CyIgcbBPPYGPI_rgK','2027-01-04T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','BSrY9UEkcxZIE8FBWwE1c','2027-01-04T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','-fBX_k5XrRhC34ZkNM75j','2027-01-04T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','DoYUtQH20oljgJo5bivaE','2027-01-04T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','8ZvIzaxtqVZ-ZIX3tJvkl','2027-01-04T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','qIQvsRT24_9hQ3BaxOvW9','2027-01-04T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','Ck9MB_97Cn6vz7iqrwC0H','2027-01-04T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','KJLyTDyiMNjduLdyu_tq3','2027-01-04T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','1PfhH4CZsXP0dWT4I8C7l','2027-01-04T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','qwZrVLGY39oRNpaLI_b_W','2027-01-04T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','BZ23uqNMkLDZ2rK-GsStj','2027-01-04T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','mURayqs3bqWVDMphcHHYE','2027-01-04T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','wOarMxmCKkJt5mNNAtULo','2027-01-04T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','pkFEiBJvjuE-VnVLNDvSF','2027-01-04T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','Ibd9CyIgcbBPPYGPI_rgK','2027-01-04T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','BSrY9UEkcxZIE8FBWwE1c','2027-01-04T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','-fBX_k5XrRhC34ZkNM75j','2027-01-04T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','DoYUtQH20oljgJo5bivaE','2027-01-04T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','8ZvIzaxtqVZ-ZIX3tJvkl','2027-01-04T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','qIQvsRT24_9hQ3BaxOvW9','2027-01-04T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','Ck9MB_97Cn6vz7iqrwC0H','2027-01-04T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','KJLyTDyiMNjduLdyu_tq3','2027-01-04T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','1PfhH4CZsXP0dWT4I8C7l','2027-01-04T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','qwZrVLGY39oRNpaLI_b_W','2027-01-04T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','BZ23uqNMkLDZ2rK-GsStj','2027-01-04T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','mURayqs3bqWVDMphcHHYE','2027-01-04T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','wOarMxmCKkJt5mNNAtULo','2027-01-04T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','pkFEiBJvjuE-VnVLNDvSF','2027-01-04T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','Ibd9CyIgcbBPPYGPI_rgK','2027-01-04T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','BSrY9UEkcxZIE8FBWwE1c','2027-01-04T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','-fBX_k5XrRhC34ZkNM75j','2027-01-04T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','DoYUtQH20oljgJo5bivaE','2027-01-04T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','8ZvIzaxtqVZ-ZIX3tJvkl','2027-01-04T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','qIQvsRT24_9hQ3BaxOvW9','2027-01-04T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','Ck9MB_97Cn6vz7iqrwC0H','2027-01-04T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','KJLyTDyiMNjduLdyu_tq3','2027-01-04T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','1PfhH4CZsXP0dWT4I8C7l','2027-01-04T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','qwZrVLGY39oRNpaLI_b_W','2027-01-04T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','BZ23uqNMkLDZ2rK-GsStj','2027-01-04T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','mURayqs3bqWVDMphcHHYE','2027-01-04T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','wOarMxmCKkJt5mNNAtULo','2027-01-04T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','pkFEiBJvjuE-VnVLNDvSF','2027-01-04T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','Ibd9CyIgcbBPPYGPI_rgK','2027-01-04T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','BSrY9UEkcxZIE8FBWwE1c','2027-01-04T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','-fBX_k5XrRhC34ZkNM75j','2027-01-04T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','DoYUtQH20oljgJo5bivaE','2027-01-04T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','8ZvIzaxtqVZ-ZIX3tJvkl','2027-01-04T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','qIQvsRT24_9hQ3BaxOvW9','2027-01-04T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','Ck9MB_97Cn6vz7iqrwC0H','2027-01-04T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','KJLyTDyiMNjduLdyu_tq3','2027-01-04T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','1PfhH4CZsXP0dWT4I8C7l','2027-01-04T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','qwZrVLGY39oRNpaLI_b_W','2027-01-04T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','BZ23uqNMkLDZ2rK-GsStj','2027-01-04T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','mURayqs3bqWVDMphcHHYE','2027-01-04T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','wOarMxmCKkJt5mNNAtULo','2027-01-04T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','pkFEiBJvjuE-VnVLNDvSF','2027-01-04T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','Ibd9CyIgcbBPPYGPI_rgK','2027-01-04T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','BSrY9UEkcxZIE8FBWwE1c','2027-01-04T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','-fBX_k5XrRhC34ZkNM75j','2027-01-04T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','DoYUtQH20oljgJo5bivaE','2027-01-04T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','8ZvIzaxtqVZ-ZIX3tJvkl','2027-01-04T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','qIQvsRT24_9hQ3BaxOvW9','2027-01-04T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','Ck9MB_97Cn6vz7iqrwC0H','2027-01-04T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','KJLyTDyiMNjduLdyu_tq3','2027-01-04T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','1PfhH4CZsXP0dWT4I8C7l','2027-01-04T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','qwZrVLGY39oRNpaLI_b_W','2027-01-04T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','BZ23uqNMkLDZ2rK-GsStj','2027-01-04T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','mURayqs3bqWVDMphcHHYE','2027-01-04T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','wOarMxmCKkJt5mNNAtULo','2027-01-04T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','pkFEiBJvjuE-VnVLNDvSF','2027-01-04T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','Ibd9CyIgcbBPPYGPI_rgK','2027-01-04T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','BSrY9UEkcxZIE8FBWwE1c','2027-01-04T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','-fBX_k5XrRhC34ZkNM75j','2027-01-04T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','DoYUtQH20oljgJo5bivaE','2027-01-04T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','8ZvIzaxtqVZ-ZIX3tJvkl','2027-01-04T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','qIQvsRT24_9hQ3BaxOvW9','2027-01-04T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','Ck9MB_97Cn6vz7iqrwC0H','2027-01-04T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','KJLyTDyiMNjduLdyu_tq3','2027-01-04T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','1PfhH4CZsXP0dWT4I8C7l','2027-01-04T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','qwZrVLGY39oRNpaLI_b_W','2027-01-04T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','BZ23uqNMkLDZ2rK-GsStj','2027-01-04T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','mURayqs3bqWVDMphcHHYE','2027-01-04T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','wOarMxmCKkJt5mNNAtULo','2027-01-04T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','pkFEiBJvjuE-VnVLNDvSF','2027-01-04T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','Ibd9CyIgcbBPPYGPI_rgK','2027-01-05T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','BSrY9UEkcxZIE8FBWwE1c','2027-01-05T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','-fBX_k5XrRhC34ZkNM75j','2027-01-05T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','DoYUtQH20oljgJo5bivaE','2027-01-05T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','8ZvIzaxtqVZ-ZIX3tJvkl','2027-01-05T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','qIQvsRT24_9hQ3BaxOvW9','2027-01-05T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','Ck9MB_97Cn6vz7iqrwC0H','2027-01-05T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','KJLyTDyiMNjduLdyu_tq3','2027-01-05T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','1PfhH4CZsXP0dWT4I8C7l','2027-01-05T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','qwZrVLGY39oRNpaLI_b_W','2027-01-05T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','BZ23uqNMkLDZ2rK-GsStj','2027-01-05T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','mURayqs3bqWVDMphcHHYE','2027-01-05T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','wOarMxmCKkJt5mNNAtULo','2027-01-05T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','pkFEiBJvjuE-VnVLNDvSF','2027-01-05T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','Ibd9CyIgcbBPPYGPI_rgK','2027-01-05T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','BSrY9UEkcxZIE8FBWwE1c','2027-01-05T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','-fBX_k5XrRhC34ZkNM75j','2027-01-05T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','DoYUtQH20oljgJo5bivaE','2027-01-05T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','8ZvIzaxtqVZ-ZIX3tJvkl','2027-01-05T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','qIQvsRT24_9hQ3BaxOvW9','2027-01-05T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','Ck9MB_97Cn6vz7iqrwC0H','2027-01-05T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','KJLyTDyiMNjduLdyu_tq3','2027-01-05T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','1PfhH4CZsXP0dWT4I8C7l','2027-01-05T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','qwZrVLGY39oRNpaLI_b_W','2027-01-05T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','BZ23uqNMkLDZ2rK-GsStj','2027-01-05T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','mURayqs3bqWVDMphcHHYE','2027-01-05T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','wOarMxmCKkJt5mNNAtULo','2027-01-05T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','pkFEiBJvjuE-VnVLNDvSF','2027-01-05T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','Ibd9CyIgcbBPPYGPI_rgK','2027-01-05T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','BSrY9UEkcxZIE8FBWwE1c','2027-01-05T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','-fBX_k5XrRhC34ZkNM75j','2027-01-05T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','DoYUtQH20oljgJo5bivaE','2027-01-05T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','8ZvIzaxtqVZ-ZIX3tJvkl','2027-01-05T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','qIQvsRT24_9hQ3BaxOvW9','2027-01-05T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','Ck9MB_97Cn6vz7iqrwC0H','2027-01-05T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','KJLyTDyiMNjduLdyu_tq3','2027-01-05T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','1PfhH4CZsXP0dWT4I8C7l','2027-01-05T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','qwZrVLGY39oRNpaLI_b_W','2027-01-05T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','BZ23uqNMkLDZ2rK-GsStj','2027-01-05T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','mURayqs3bqWVDMphcHHYE','2027-01-05T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','wOarMxmCKkJt5mNNAtULo','2027-01-05T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','pkFEiBJvjuE-VnVLNDvSF','2027-01-05T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','Ibd9CyIgcbBPPYGPI_rgK','2027-01-05T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','BSrY9UEkcxZIE8FBWwE1c','2027-01-05T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','-fBX_k5XrRhC34ZkNM75j','2027-01-05T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','DoYUtQH20oljgJo5bivaE','2027-01-05T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','8ZvIzaxtqVZ-ZIX3tJvkl','2027-01-05T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','qIQvsRT24_9hQ3BaxOvW9','2027-01-05T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','Ck9MB_97Cn6vz7iqrwC0H','2027-01-05T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','KJLyTDyiMNjduLdyu_tq3','2027-01-05T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','1PfhH4CZsXP0dWT4I8C7l','2027-01-05T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','qwZrVLGY39oRNpaLI_b_W','2027-01-05T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','BZ23uqNMkLDZ2rK-GsStj','2027-01-05T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','mURayqs3bqWVDMphcHHYE','2027-01-05T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','wOarMxmCKkJt5mNNAtULo','2027-01-05T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','pkFEiBJvjuE-VnVLNDvSF','2027-01-05T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','Ibd9CyIgcbBPPYGPI_rgK','2027-01-05T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','BSrY9UEkcxZIE8FBWwE1c','2027-01-05T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','-fBX_k5XrRhC34ZkNM75j','2027-01-05T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','DoYUtQH20oljgJo5bivaE','2027-01-05T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','8ZvIzaxtqVZ-ZIX3tJvkl','2027-01-05T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','qIQvsRT24_9hQ3BaxOvW9','2027-01-05T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','Ck9MB_97Cn6vz7iqrwC0H','2027-01-05T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','KJLyTDyiMNjduLdyu_tq3','2027-01-05T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','1PfhH4CZsXP0dWT4I8C7l','2027-01-05T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','qwZrVLGY39oRNpaLI_b_W','2027-01-05T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','BZ23uqNMkLDZ2rK-GsStj','2027-01-05T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','mURayqs3bqWVDMphcHHYE','2027-01-05T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','wOarMxmCKkJt5mNNAtULo','2027-01-05T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','pkFEiBJvjuE-VnVLNDvSF','2027-01-05T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','Ibd9CyIgcbBPPYGPI_rgK','2027-01-05T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','BSrY9UEkcxZIE8FBWwE1c','2027-01-05T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','-fBX_k5XrRhC34ZkNM75j','2027-01-05T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','DoYUtQH20oljgJo5bivaE','2027-01-05T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','8ZvIzaxtqVZ-ZIX3tJvkl','2027-01-05T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','qIQvsRT24_9hQ3BaxOvW9','2027-01-05T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','Ck9MB_97Cn6vz7iqrwC0H','2027-01-05T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','KJLyTDyiMNjduLdyu_tq3','2027-01-05T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','1PfhH4CZsXP0dWT4I8C7l','2027-01-05T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','qwZrVLGY39oRNpaLI_b_W','2027-01-05T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','BZ23uqNMkLDZ2rK-GsStj','2027-01-05T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','mURayqs3bqWVDMphcHHYE','2027-01-05T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','wOarMxmCKkJt5mNNAtULo','2027-01-05T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','pkFEiBJvjuE-VnVLNDvSF','2027-01-05T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','Ibd9CyIgcbBPPYGPI_rgK','2027-01-06T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','BSrY9UEkcxZIE8FBWwE1c','2027-01-06T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','-fBX_k5XrRhC34ZkNM75j','2027-01-06T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','DoYUtQH20oljgJo5bivaE','2027-01-06T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','8ZvIzaxtqVZ-ZIX3tJvkl','2027-01-06T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','qIQvsRT24_9hQ3BaxOvW9','2027-01-06T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','Ck9MB_97Cn6vz7iqrwC0H','2027-01-06T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','KJLyTDyiMNjduLdyu_tq3','2027-01-06T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','1PfhH4CZsXP0dWT4I8C7l','2027-01-06T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','qwZrVLGY39oRNpaLI_b_W','2027-01-06T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','BZ23uqNMkLDZ2rK-GsStj','2027-01-06T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','mURayqs3bqWVDMphcHHYE','2027-01-06T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','wOarMxmCKkJt5mNNAtULo','2027-01-06T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','pkFEiBJvjuE-VnVLNDvSF','2027-01-06T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','Ibd9CyIgcbBPPYGPI_rgK','2027-01-06T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','BSrY9UEkcxZIE8FBWwE1c','2027-01-06T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','-fBX_k5XrRhC34ZkNM75j','2027-01-06T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','DoYUtQH20oljgJo5bivaE','2027-01-06T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','8ZvIzaxtqVZ-ZIX3tJvkl','2027-01-06T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','qIQvsRT24_9hQ3BaxOvW9','2027-01-06T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','Ck9MB_97Cn6vz7iqrwC0H','2027-01-06T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','KJLyTDyiMNjduLdyu_tq3','2027-01-06T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','1PfhH4CZsXP0dWT4I8C7l','2027-01-06T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','qwZrVLGY39oRNpaLI_b_W','2027-01-06T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','BZ23uqNMkLDZ2rK-GsStj','2027-01-06T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','mURayqs3bqWVDMphcHHYE','2027-01-06T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','wOarMxmCKkJt5mNNAtULo','2027-01-06T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','pkFEiBJvjuE-VnVLNDvSF','2027-01-06T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','Ibd9CyIgcbBPPYGPI_rgK','2027-01-06T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','BSrY9UEkcxZIE8FBWwE1c','2027-01-06T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','-fBX_k5XrRhC34ZkNM75j','2027-01-06T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','DoYUtQH20oljgJo5bivaE','2027-01-06T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','8ZvIzaxtqVZ-ZIX3tJvkl','2027-01-06T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','qIQvsRT24_9hQ3BaxOvW9','2027-01-06T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','Ck9MB_97Cn6vz7iqrwC0H','2027-01-06T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','KJLyTDyiMNjduLdyu_tq3','2027-01-06T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','1PfhH4CZsXP0dWT4I8C7l','2027-01-06T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','qwZrVLGY39oRNpaLI_b_W','2027-01-06T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','BZ23uqNMkLDZ2rK-GsStj','2027-01-06T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','mURayqs3bqWVDMphcHHYE','2027-01-06T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','wOarMxmCKkJt5mNNAtULo','2027-01-06T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','pkFEiBJvjuE-VnVLNDvSF','2027-01-06T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','Ibd9CyIgcbBPPYGPI_rgK','2027-01-06T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','BSrY9UEkcxZIE8FBWwE1c','2027-01-06T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','-fBX_k5XrRhC34ZkNM75j','2027-01-06T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','DoYUtQH20oljgJo5bivaE','2027-01-06T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','8ZvIzaxtqVZ-ZIX3tJvkl','2027-01-06T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','qIQvsRT24_9hQ3BaxOvW9','2027-01-06T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','Ck9MB_97Cn6vz7iqrwC0H','2027-01-06T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','KJLyTDyiMNjduLdyu_tq3','2027-01-06T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','1PfhH4CZsXP0dWT4I8C7l','2027-01-06T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','qwZrVLGY39oRNpaLI_b_W','2027-01-06T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','BZ23uqNMkLDZ2rK-GsStj','2027-01-06T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','mURayqs3bqWVDMphcHHYE','2027-01-06T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','wOarMxmCKkJt5mNNAtULo','2027-01-06T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','pkFEiBJvjuE-VnVLNDvSF','2027-01-06T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','Ibd9CyIgcbBPPYGPI_rgK','2027-01-06T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','BSrY9UEkcxZIE8FBWwE1c','2027-01-06T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','-fBX_k5XrRhC34ZkNM75j','2027-01-06T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','DoYUtQH20oljgJo5bivaE','2027-01-06T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','8ZvIzaxtqVZ-ZIX3tJvkl','2027-01-06T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','qIQvsRT24_9hQ3BaxOvW9','2027-01-06T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','Ck9MB_97Cn6vz7iqrwC0H','2027-01-06T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','KJLyTDyiMNjduLdyu_tq3','2027-01-06T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','1PfhH4CZsXP0dWT4I8C7l','2027-01-06T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','qwZrVLGY39oRNpaLI_b_W','2027-01-06T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','BZ23uqNMkLDZ2rK-GsStj','2027-01-06T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','mURayqs3bqWVDMphcHHYE','2027-01-06T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','wOarMxmCKkJt5mNNAtULo','2027-01-06T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','pkFEiBJvjuE-VnVLNDvSF','2027-01-06T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','Ibd9CyIgcbBPPYGPI_rgK','2027-01-06T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','BSrY9UEkcxZIE8FBWwE1c','2027-01-06T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','-fBX_k5XrRhC34ZkNM75j','2027-01-06T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','DoYUtQH20oljgJo5bivaE','2027-01-06T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','8ZvIzaxtqVZ-ZIX3tJvkl','2027-01-06T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','qIQvsRT24_9hQ3BaxOvW9','2027-01-06T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','Ck9MB_97Cn6vz7iqrwC0H','2027-01-06T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','KJLyTDyiMNjduLdyu_tq3','2027-01-06T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','1PfhH4CZsXP0dWT4I8C7l','2027-01-06T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','qwZrVLGY39oRNpaLI_b_W','2027-01-06T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','BZ23uqNMkLDZ2rK-GsStj','2027-01-06T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','mURayqs3bqWVDMphcHHYE','2027-01-06T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','wOarMxmCKkJt5mNNAtULo','2027-01-06T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('mr0uNQ8bqaeVzhlPHpsZ7','pkFEiBJvjuE-VnVLNDvSF','2027-01-06T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','Ibd9CyIgcbBPPYGPI_rgK','2026-12-31T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','BSrY9UEkcxZIE8FBWwE1c','2026-12-31T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','-fBX_k5XrRhC34ZkNM75j','2026-12-31T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','DoYUtQH20oljgJo5bivaE','2026-12-31T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','8ZvIzaxtqVZ-ZIX3tJvkl','2026-12-31T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','qIQvsRT24_9hQ3BaxOvW9','2026-12-31T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','Ck9MB_97Cn6vz7iqrwC0H','2026-12-31T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','KJLyTDyiMNjduLdyu_tq3','2026-12-31T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','1PfhH4CZsXP0dWT4I8C7l','2026-12-31T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','qwZrVLGY39oRNpaLI_b_W','2026-12-31T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','BZ23uqNMkLDZ2rK-GsStj','2026-12-31T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','mURayqs3bqWVDMphcHHYE','2026-12-31T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','wOarMxmCKkJt5mNNAtULo','2026-12-31T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','pkFEiBJvjuE-VnVLNDvSF','2026-12-31T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','Ibd9CyIgcbBPPYGPI_rgK','2026-12-31T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','BSrY9UEkcxZIE8FBWwE1c','2026-12-31T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','-fBX_k5XrRhC34ZkNM75j','2026-12-31T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','DoYUtQH20oljgJo5bivaE','2026-12-31T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','8ZvIzaxtqVZ-ZIX3tJvkl','2026-12-31T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','qIQvsRT24_9hQ3BaxOvW9','2026-12-31T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','Ck9MB_97Cn6vz7iqrwC0H','2026-12-31T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','KJLyTDyiMNjduLdyu_tq3','2026-12-31T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','1PfhH4CZsXP0dWT4I8C7l','2026-12-31T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','qwZrVLGY39oRNpaLI_b_W','2026-12-31T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','BZ23uqNMkLDZ2rK-GsStj','2026-12-31T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','mURayqs3bqWVDMphcHHYE','2026-12-31T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','wOarMxmCKkJt5mNNAtULo','2026-12-31T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','pkFEiBJvjuE-VnVLNDvSF','2026-12-31T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','Ibd9CyIgcbBPPYGPI_rgK','2026-12-31T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','BSrY9UEkcxZIE8FBWwE1c','2026-12-31T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','-fBX_k5XrRhC34ZkNM75j','2026-12-31T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','DoYUtQH20oljgJo5bivaE','2026-12-31T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','8ZvIzaxtqVZ-ZIX3tJvkl','2026-12-31T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','qIQvsRT24_9hQ3BaxOvW9','2026-12-31T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','Ck9MB_97Cn6vz7iqrwC0H','2026-12-31T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','KJLyTDyiMNjduLdyu_tq3','2026-12-31T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','1PfhH4CZsXP0dWT4I8C7l','2026-12-31T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','qwZrVLGY39oRNpaLI_b_W','2026-12-31T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','BZ23uqNMkLDZ2rK-GsStj','2026-12-31T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','mURayqs3bqWVDMphcHHYE','2026-12-31T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','wOarMxmCKkJt5mNNAtULo','2026-12-31T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','pkFEiBJvjuE-VnVLNDvSF','2026-12-31T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','Ibd9CyIgcbBPPYGPI_rgK','2026-12-31T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','BSrY9UEkcxZIE8FBWwE1c','2026-12-31T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','-fBX_k5XrRhC34ZkNM75j','2026-12-31T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','DoYUtQH20oljgJo5bivaE','2026-12-31T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','8ZvIzaxtqVZ-ZIX3tJvkl','2026-12-31T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','qIQvsRT24_9hQ3BaxOvW9','2026-12-31T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','Ck9MB_97Cn6vz7iqrwC0H','2026-12-31T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','KJLyTDyiMNjduLdyu_tq3','2026-12-31T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','1PfhH4CZsXP0dWT4I8C7l','2026-12-31T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','qwZrVLGY39oRNpaLI_b_W','2026-12-31T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','BZ23uqNMkLDZ2rK-GsStj','2026-12-31T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','mURayqs3bqWVDMphcHHYE','2026-12-31T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','wOarMxmCKkJt5mNNAtULo','2026-12-31T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','pkFEiBJvjuE-VnVLNDvSF','2026-12-31T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','Ibd9CyIgcbBPPYGPI_rgK','2026-12-31T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','BSrY9UEkcxZIE8FBWwE1c','2026-12-31T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','-fBX_k5XrRhC34ZkNM75j','2026-12-31T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','DoYUtQH20oljgJo5bivaE','2026-12-31T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','8ZvIzaxtqVZ-ZIX3tJvkl','2026-12-31T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','qIQvsRT24_9hQ3BaxOvW9','2026-12-31T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','Ck9MB_97Cn6vz7iqrwC0H','2026-12-31T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','KJLyTDyiMNjduLdyu_tq3','2026-12-31T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','1PfhH4CZsXP0dWT4I8C7l','2026-12-31T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','qwZrVLGY39oRNpaLI_b_W','2026-12-31T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','BZ23uqNMkLDZ2rK-GsStj','2026-12-31T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','mURayqs3bqWVDMphcHHYE','2026-12-31T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','wOarMxmCKkJt5mNNAtULo','2026-12-31T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','pkFEiBJvjuE-VnVLNDvSF','2026-12-31T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','Ibd9CyIgcbBPPYGPI_rgK','2026-12-31T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','BSrY9UEkcxZIE8FBWwE1c','2026-12-31T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','-fBX_k5XrRhC34ZkNM75j','2026-12-31T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','DoYUtQH20oljgJo5bivaE','2026-12-31T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','8ZvIzaxtqVZ-ZIX3tJvkl','2026-12-31T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','qIQvsRT24_9hQ3BaxOvW9','2026-12-31T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','Ck9MB_97Cn6vz7iqrwC0H','2026-12-31T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','KJLyTDyiMNjduLdyu_tq3','2026-12-31T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','1PfhH4CZsXP0dWT4I8C7l','2026-12-31T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','qwZrVLGY39oRNpaLI_b_W','2026-12-31T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','BZ23uqNMkLDZ2rK-GsStj','2026-12-31T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','mURayqs3bqWVDMphcHHYE','2026-12-31T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','wOarMxmCKkJt5mNNAtULo','2026-12-31T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','pkFEiBJvjuE-VnVLNDvSF','2026-12-31T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','Ibd9CyIgcbBPPYGPI_rgK','2027-01-01T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','BSrY9UEkcxZIE8FBWwE1c','2027-01-01T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','-fBX_k5XrRhC34ZkNM75j','2027-01-01T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','DoYUtQH20oljgJo5bivaE','2027-01-01T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','8ZvIzaxtqVZ-ZIX3tJvkl','2027-01-01T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','qIQvsRT24_9hQ3BaxOvW9','2027-01-01T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','Ck9MB_97Cn6vz7iqrwC0H','2027-01-01T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','KJLyTDyiMNjduLdyu_tq3','2027-01-01T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','1PfhH4CZsXP0dWT4I8C7l','2027-01-01T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','qwZrVLGY39oRNpaLI_b_W','2027-01-01T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','BZ23uqNMkLDZ2rK-GsStj','2027-01-01T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','mURayqs3bqWVDMphcHHYE','2027-01-01T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','wOarMxmCKkJt5mNNAtULo','2027-01-01T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','pkFEiBJvjuE-VnVLNDvSF','2027-01-01T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','Ibd9CyIgcbBPPYGPI_rgK','2027-01-01T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','BSrY9UEkcxZIE8FBWwE1c','2027-01-01T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','-fBX_k5XrRhC34ZkNM75j','2027-01-01T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','DoYUtQH20oljgJo5bivaE','2027-01-01T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','8ZvIzaxtqVZ-ZIX3tJvkl','2027-01-01T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','qIQvsRT24_9hQ3BaxOvW9','2027-01-01T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','Ck9MB_97Cn6vz7iqrwC0H','2027-01-01T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','KJLyTDyiMNjduLdyu_tq3','2027-01-01T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','1PfhH4CZsXP0dWT4I8C7l','2027-01-01T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','qwZrVLGY39oRNpaLI_b_W','2027-01-01T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','BZ23uqNMkLDZ2rK-GsStj','2027-01-01T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','mURayqs3bqWVDMphcHHYE','2027-01-01T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','wOarMxmCKkJt5mNNAtULo','2027-01-01T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','pkFEiBJvjuE-VnVLNDvSF','2027-01-01T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','Ibd9CyIgcbBPPYGPI_rgK','2027-01-01T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','BSrY9UEkcxZIE8FBWwE1c','2027-01-01T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','-fBX_k5XrRhC34ZkNM75j','2027-01-01T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','DoYUtQH20oljgJo5bivaE','2027-01-01T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','8ZvIzaxtqVZ-ZIX3tJvkl','2027-01-01T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','qIQvsRT24_9hQ3BaxOvW9','2027-01-01T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','Ck9MB_97Cn6vz7iqrwC0H','2027-01-01T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','KJLyTDyiMNjduLdyu_tq3','2027-01-01T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','1PfhH4CZsXP0dWT4I8C7l','2027-01-01T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','qwZrVLGY39oRNpaLI_b_W','2027-01-01T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','BZ23uqNMkLDZ2rK-GsStj','2027-01-01T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','mURayqs3bqWVDMphcHHYE','2027-01-01T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','wOarMxmCKkJt5mNNAtULo','2027-01-01T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','pkFEiBJvjuE-VnVLNDvSF','2027-01-01T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','Ibd9CyIgcbBPPYGPI_rgK','2027-01-01T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','BSrY9UEkcxZIE8FBWwE1c','2027-01-01T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','-fBX_k5XrRhC34ZkNM75j','2027-01-01T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','DoYUtQH20oljgJo5bivaE','2027-01-01T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','8ZvIzaxtqVZ-ZIX3tJvkl','2027-01-01T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','qIQvsRT24_9hQ3BaxOvW9','2027-01-01T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','Ck9MB_97Cn6vz7iqrwC0H','2027-01-01T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','KJLyTDyiMNjduLdyu_tq3','2027-01-01T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','1PfhH4CZsXP0dWT4I8C7l','2027-01-01T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','qwZrVLGY39oRNpaLI_b_W','2027-01-01T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','BZ23uqNMkLDZ2rK-GsStj','2027-01-01T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','mURayqs3bqWVDMphcHHYE','2027-01-01T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','wOarMxmCKkJt5mNNAtULo','2027-01-01T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','pkFEiBJvjuE-VnVLNDvSF','2027-01-01T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','Ibd9CyIgcbBPPYGPI_rgK','2027-01-01T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','BSrY9UEkcxZIE8FBWwE1c','2027-01-01T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','-fBX_k5XrRhC34ZkNM75j','2027-01-01T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','DoYUtQH20oljgJo5bivaE','2027-01-01T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','8ZvIzaxtqVZ-ZIX3tJvkl','2027-01-01T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','qIQvsRT24_9hQ3BaxOvW9','2027-01-01T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','Ck9MB_97Cn6vz7iqrwC0H','2027-01-01T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','KJLyTDyiMNjduLdyu_tq3','2027-01-01T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','1PfhH4CZsXP0dWT4I8C7l','2027-01-01T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','qwZrVLGY39oRNpaLI_b_W','2027-01-01T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','BZ23uqNMkLDZ2rK-GsStj','2027-01-01T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','mURayqs3bqWVDMphcHHYE','2027-01-01T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','wOarMxmCKkJt5mNNAtULo','2027-01-01T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','pkFEiBJvjuE-VnVLNDvSF','2027-01-01T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','Ibd9CyIgcbBPPYGPI_rgK','2027-01-01T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','BSrY9UEkcxZIE8FBWwE1c','2027-01-01T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','-fBX_k5XrRhC34ZkNM75j','2027-01-01T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','DoYUtQH20oljgJo5bivaE','2027-01-01T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','8ZvIzaxtqVZ-ZIX3tJvkl','2027-01-01T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','qIQvsRT24_9hQ3BaxOvW9','2027-01-01T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','Ck9MB_97Cn6vz7iqrwC0H','2027-01-01T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','KJLyTDyiMNjduLdyu_tq3','2027-01-01T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','1PfhH4CZsXP0dWT4I8C7l','2027-01-01T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','qwZrVLGY39oRNpaLI_b_W','2027-01-01T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','BZ23uqNMkLDZ2rK-GsStj','2027-01-01T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','mURayqs3bqWVDMphcHHYE','2027-01-01T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','wOarMxmCKkJt5mNNAtULo','2027-01-01T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','pkFEiBJvjuE-VnVLNDvSF','2027-01-01T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','Ibd9CyIgcbBPPYGPI_rgK','2027-01-02T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','BSrY9UEkcxZIE8FBWwE1c','2027-01-02T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','-fBX_k5XrRhC34ZkNM75j','2027-01-02T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','DoYUtQH20oljgJo5bivaE','2027-01-02T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','8ZvIzaxtqVZ-ZIX3tJvkl','2027-01-02T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','qIQvsRT24_9hQ3BaxOvW9','2027-01-02T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','Ck9MB_97Cn6vz7iqrwC0H','2027-01-02T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','KJLyTDyiMNjduLdyu_tq3','2027-01-02T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','1PfhH4CZsXP0dWT4I8C7l','2027-01-02T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','qwZrVLGY39oRNpaLI_b_W','2027-01-02T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','BZ23uqNMkLDZ2rK-GsStj','2027-01-02T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','mURayqs3bqWVDMphcHHYE','2027-01-02T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','wOarMxmCKkJt5mNNAtULo','2027-01-02T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','pkFEiBJvjuE-VnVLNDvSF','2027-01-02T13:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','Ibd9CyIgcbBPPYGPI_rgK','2027-01-02T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','BSrY9UEkcxZIE8FBWwE1c','2027-01-02T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','-fBX_k5XrRhC34ZkNM75j','2027-01-02T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','DoYUtQH20oljgJo5bivaE','2027-01-02T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','8ZvIzaxtqVZ-ZIX3tJvkl','2027-01-02T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','qIQvsRT24_9hQ3BaxOvW9','2027-01-02T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','Ck9MB_97Cn6vz7iqrwC0H','2027-01-02T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','KJLyTDyiMNjduLdyu_tq3','2027-01-02T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','1PfhH4CZsXP0dWT4I8C7l','2027-01-02T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','qwZrVLGY39oRNpaLI_b_W','2027-01-02T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','BZ23uqNMkLDZ2rK-GsStj','2027-01-02T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','mURayqs3bqWVDMphcHHYE','2027-01-02T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','wOarMxmCKkJt5mNNAtULo','2027-01-02T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','pkFEiBJvjuE-VnVLNDvSF','2027-01-02T13:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','Ibd9CyIgcbBPPYGPI_rgK','2027-01-02T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','BSrY9UEkcxZIE8FBWwE1c','2027-01-02T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','-fBX_k5XrRhC34ZkNM75j','2027-01-02T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','DoYUtQH20oljgJo5bivaE','2027-01-02T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','8ZvIzaxtqVZ-ZIX3tJvkl','2027-01-02T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','qIQvsRT24_9hQ3BaxOvW9','2027-01-02T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','Ck9MB_97Cn6vz7iqrwC0H','2027-01-02T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','KJLyTDyiMNjduLdyu_tq3','2027-01-02T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','1PfhH4CZsXP0dWT4I8C7l','2027-01-02T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','qwZrVLGY39oRNpaLI_b_W','2027-01-02T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','BZ23uqNMkLDZ2rK-GsStj','2027-01-02T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','mURayqs3bqWVDMphcHHYE','2027-01-02T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','wOarMxmCKkJt5mNNAtULo','2027-01-02T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','pkFEiBJvjuE-VnVLNDvSF','2027-01-02T14:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','Ibd9CyIgcbBPPYGPI_rgK','2027-01-02T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','BSrY9UEkcxZIE8FBWwE1c','2027-01-02T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','-fBX_k5XrRhC34ZkNM75j','2027-01-02T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','DoYUtQH20oljgJo5bivaE','2027-01-02T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','8ZvIzaxtqVZ-ZIX3tJvkl','2027-01-02T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','qIQvsRT24_9hQ3BaxOvW9','2027-01-02T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','Ck9MB_97Cn6vz7iqrwC0H','2027-01-02T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','KJLyTDyiMNjduLdyu_tq3','2027-01-02T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','1PfhH4CZsXP0dWT4I8C7l','2027-01-02T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','qwZrVLGY39oRNpaLI_b_W','2027-01-02T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','BZ23uqNMkLDZ2rK-GsStj','2027-01-02T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','mURayqs3bqWVDMphcHHYE','2027-01-02T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','wOarMxmCKkJt5mNNAtULo','2027-01-02T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','pkFEiBJvjuE-VnVLNDvSF','2027-01-02T14:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','Ibd9CyIgcbBPPYGPI_rgK','2027-01-02T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','BSrY9UEkcxZIE8FBWwE1c','2027-01-02T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','-fBX_k5XrRhC34ZkNM75j','2027-01-02T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','DoYUtQH20oljgJo5bivaE','2027-01-02T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','8ZvIzaxtqVZ-ZIX3tJvkl','2027-01-02T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','qIQvsRT24_9hQ3BaxOvW9','2027-01-02T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','Ck9MB_97Cn6vz7iqrwC0H','2027-01-02T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','KJLyTDyiMNjduLdyu_tq3','2027-01-02T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','1PfhH4CZsXP0dWT4I8C7l','2027-01-02T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','qwZrVLGY39oRNpaLI_b_W','2027-01-02T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','BZ23uqNMkLDZ2rK-GsStj','2027-01-02T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','mURayqs3bqWVDMphcHHYE','2027-01-02T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','wOarMxmCKkJt5mNNAtULo','2027-01-02T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','pkFEiBJvjuE-VnVLNDvSF','2027-01-02T15:00:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','Ibd9CyIgcbBPPYGPI_rgK','2027-01-02T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','BSrY9UEkcxZIE8FBWwE1c','2027-01-02T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','-fBX_k5XrRhC34ZkNM75j','2027-01-02T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','DoYUtQH20oljgJo5bivaE','2027-01-02T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','8ZvIzaxtqVZ-ZIX3tJvkl','2027-01-02T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','qIQvsRT24_9hQ3BaxOvW9','2027-01-02T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','Ck9MB_97Cn6vz7iqrwC0H','2027-01-02T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','KJLyTDyiMNjduLdyu_tq3','2027-01-02T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','1PfhH4CZsXP0dWT4I8C7l','2027-01-02T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','qwZrVLGY39oRNpaLI_b_W','2027-01-02T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','BZ23uqNMkLDZ2rK-GsStj','2027-01-02T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','mURayqs3bqWVDMphcHHYE','2027-01-02T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','wOarMxmCKkJt5mNNAtULo','2027-01-02T15:30:00.000Z');
INSERT INTO "meeting_availability" VALUES('qSMG7pCQ91qQ2VfZblwK7','pkFEiBJvjuE-VnVLNDvSF','2027-01-02T15:30:00.000Z');
CREATE TABLE `meeting_points` (
	`id` text PRIMARY KEY NOT NULL,
	`event_id` text NOT NULL,
	`name` text NOT NULL,
	`description` text DEFAULT '' NOT NULL,
	`sort_index` integer DEFAULT 0 NOT NULL, `version` integer DEFAULT 1 NOT NULL,
	FOREIGN KEY (`event_id`) REFERENCES `events`(`id`) ON UPDATE no action ON DELETE cascade
);
INSERT INTO "meeting_points" VALUES('VzMZRwho7bwbccpzO2xPu','TJSQFpy1wN-9VagRiHCmw','Coffee bar','By the main staircase, open all day.',0,1);
INSERT INTO "meeting_points" VALUES('WZVuvmXEvHn8IDGkX7GxK','TJSQFpy1wN-9VagRiHCmw','Garden bench','Behind the kitchen, weather permitting.',1,1);
INSERT INTO "meeting_points" VALUES('CK4XRcXHrSrtmxyJ41yES','mr0uNQ8bqaeVzhlPHpsZ7','Coffee bar','By the main staircase, open all day.',0,1);
INSERT INTO "meeting_points" VALUES('umzqG7GgkpIvlmYo1F_kR','mr0uNQ8bqaeVzhlPHpsZ7','Garden bench','Behind the kitchen, weather permitting.',1,1);
INSERT INTO "meeting_points" VALUES('CvfRTNZA3Qt_q96NKsz4E','qSMG7pCQ91qQ2VfZblwK7','Coffee bar','By the main staircase, open all day.',0,1);
INSERT INTO "meeting_points" VALUES('oJ7NrsYfSv9jx0Wf9ZqPI','qSMG7pCQ91qQ2VfZblwK7','Garden bench','Behind the kitchen, weather permitting.',1,1);
CREATE TABLE `meetings` (
	`id` text PRIMARY KEY NOT NULL,
	`event_id` text NOT NULL,
	`requester_id` text NOT NULL,
	`recipient_id` text NOT NULL,
	`slot_start` text NOT NULL,
	`slot_end` text NOT NULL,
	`meeting_point` text NOT NULL,
	`message` text DEFAULT '' NOT NULL,
	`status` text DEFAULT 'pending' NOT NULL,
	`created_at` text NOT NULL,
	`responded_at` text, `cancel_note` text DEFAULT '' NOT NULL,
	FOREIGN KEY (`event_id`) REFERENCES `events`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`requester_id`) REFERENCES `guests`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`recipient_id`) REFERENCES `guests`(`id`) ON UPDATE no action ON DELETE cascade
);
INSERT INTO "meetings" VALUES('QdHKvhjs70k_19UwBJwt5','qSMG7pCQ91qQ2VfZblwK7','pkFEiBJvjuE-VnVLNDvSF','7n9bYYbbKJ086SrolrJqU','2026-12-31T09:00:00.000Z','2026-12-31T09:30:00.000Z','Coffee bar','Container queries, and where they still bite.','accepted','2026-12-17T06:16:43.693Z','2026-12-17T06:16:43.693Z','');
INSERT INTO "meetings" VALUES('GiNSeOKvdrQQH0UuzpPsC','qSMG7pCQ91qQ2VfZblwK7','qwZrVLGY39oRNpaLI_b_W','7n9bYYbbKJ086SrolrJqU','2026-12-31T09:00:00.000Z','2026-12-31T09:30:00.000Z','Garden bench','Could I steal you for the same half hour?','pending','2026-12-17T06:16:43.693Z',NULL,'');
INSERT INTO "meetings" VALUES('xUY3VhqYH07YQdKa-2bbS','qSMG7pCQ91qQ2VfZblwK7','4fGv9zDzPXyQpDe4jQ_70','7n9bYYbbKJ086SrolrJqU','2026-12-31T10:00:00.000Z','2026-12-31T10:30:00.000Z','Coffee bar','Free at eleven?','pending','2026-12-17T06:16:43.693Z',NULL,'');
INSERT INTO "meetings" VALUES('5DfsfXl7k22fV6KohrNGT','qSMG7pCQ91qQ2VfZblwK7','BZ23uqNMkLDZ2rK-GsStj','7n9bYYbbKJ086SrolrJqU','2026-12-31T10:00:00.000Z','2026-12-31T10:30:00.000Z','Coffee bar','Free at eleven?','pending','2026-12-17T06:16:43.693Z',NULL,'');
INSERT INTO "meetings" VALUES('n_EHQEzM3Zfxlfb0PLpEp','qSMG7pCQ91qQ2VfZblwK7','xzM-HYQWQnnH0w2-UQQc4','7n9bYYbbKJ086SrolrJqU','2026-12-31T10:00:00.000Z','2026-12-31T10:30:00.000Z','Coffee bar','Free at eleven?','pending','2026-12-17T06:16:43.693Z',NULL,'');
INSERT INTO "meetings" VALUES('b8O9ZRMMxXRIT1gAUMdit','qSMG7pCQ91qQ2VfZblwK7','7n9bYYbbKJ086SrolrJqU','mURayqs3bqWVDMphcHHYE','2026-12-31T14:30:00.000Z','2026-12-31T15:00:00.000Z','Garden bench','Keen to hear how you run your platform team.','accepted','2026-12-17T06:16:43.693Z','2026-12-17T06:16:43.693Z','');
CREATE TABLE `notifications` (
	`id` text PRIMARY KEY NOT NULL,
	`guest_id` text NOT NULL,
	`type` text NOT NULL,
	`text` text NOT NULL,
	`url` text NOT NULL,
	`created_at` text NOT NULL,
	`read_at` text, `message` text,
	FOREIGN KEY (`guest_id`) REFERENCES `guests`(`id`) ON UPDATE no action ON DELETE cascade
);
CREATE TABLE `push_keys` (
	`id` text PRIMARY KEY NOT NULL,
	`public_key` text NOT NULL,
	`private_key` text NOT NULL,
	`created_at` text NOT NULL
);
CREATE TABLE `push_subscriptions` (
	`id` text PRIMARY KEY NOT NULL,
	`guest_id` text NOT NULL,
	`endpoint` text NOT NULL,
	`p256dh` text NOT NULL,
	`auth` text NOT NULL,
	`created_at` text NOT NULL,
	FOREIGN KEY (`guest_id`) REFERENCES `guests`(`id`) ON UPDATE no action ON DELETE cascade
);
CREATE TABLE `session_reminders` (
	`session_id` text NOT NULL,
	`guest_id` text NOT NULL,
	`kind` text NOT NULL,
	`due_time` text NOT NULL,
	`claimed_at` text,
	`sent_at` text,
	`first_failed_at` text,
	`notified_at` text,
	PRIMARY KEY(`session_id`, `guest_id`, `kind`),
	FOREIGN KEY (`session_id`) REFERENCES `sessions`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`guest_id`) REFERENCES `guests`(`id`) ON UPDATE no action ON DELETE cascade
);
CREATE TABLE `location_unavailability` (
	`id` text PRIMARY KEY NOT NULL,
	`event_id` text NOT NULL,
	`location_id` text NOT NULL,
	`start` text NOT NULL,
	`end` text NOT NULL,
	FOREIGN KEY (`event_id`) REFERENCES `events`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`location_id`) REFERENCES `locations`(`id`) ON UPDATE no action ON DELETE cascade
);
CREATE TABLE `changes` (
	`seq` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`id` text NOT NULL,
	`event_id` text,
	`type` text NOT NULL,
	`subject_type` text NOT NULL,
	`subject_id` text NOT NULL,
	`actor_type` text NOT NULL,
	`actor_id` text,
	`occurred_at` text NOT NULL,
	`payload` text NOT NULL
, `audience` text, `correlation_id` text, `command_key` text);
CREATE TABLE `job_leases` (
	`name` text PRIMARY KEY NOT NULL,
	`owner` text NOT NULL,
	`expires_at` text NOT NULL
);
CREATE TABLE `job_cursors` (
	`name` text PRIMARY KEY NOT NULL,
	`seq` integer NOT NULL
);
CREATE TABLE `deliveries` (
	`id` text PRIMARY KEY NOT NULL,
	`guest_id` text NOT NULL,
	`channel` text NOT NULL,
	`payload` text NOT NULL,
	`attempts` integer DEFAULT 0 NOT NULL,
	`next_attempt_at` text,
	`first_failed_at` text,
	`last_error` text,
	`sent_at` text,
	`abandoned_at` text,
	FOREIGN KEY (`guest_id`) REFERENCES `guests`(`id`) ON UPDATE no action ON DELETE cascade
);
CREATE TABLE `idempotency_keys` (
	`actor` text NOT NULL,
	`key` text NOT NULL,
	`method` text NOT NULL,
	`path` text NOT NULL,
	`body_hash` text NOT NULL,
	`status` integer,
	`headers` text,
	`body` text,
	`created_at` text NOT NULL,
	PRIMARY KEY(`actor`, `key`)
);
CREATE TABLE `login_sessions` (
	`id` text PRIMARY KEY NOT NULL,
	`guest_id` text NOT NULL,
	`event_id` text,
	`assurance` text NOT NULL,
	`created_at` text NOT NULL,
	`expires_at` text NOT NULL,
	`last_seen_at` text NOT NULL,
	`device` text, `via` text DEFAULT 'name' NOT NULL,
	FOREIGN KEY (`guest_id`) REFERENCES `guests`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`event_id`) REFERENCES `events`(`id`) ON UPDATE no action ON DELETE cascade
);
CREATE TABLE `bootstrap_tokens` (
	`hash` text PRIMARY KEY NOT NULL,
	`created_at` text NOT NULL,
	`expires_at` text NOT NULL
);
CREATE TABLE `join_tokens` (
	`hash` text PRIMARY KEY NOT NULL,
	`guest_id` text NOT NULL,
	`event_id` text NOT NULL,
	`created_at` text NOT NULL,
	FOREIGN KEY (`guest_id`) REFERENCES `guests`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`event_id`) REFERENCES `events`(`id`) ON UPDATE no action ON DELETE cascade
);
CREATE TABLE "guests" (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`email` text,
	`about_me` text,
	`pronouns` text,
	`based_in` text,
	`prompts` text,
	`languages` text,
	`contacts` text,
	`email_on_rsvp_change` integer DEFAULT true NOT NULL,
	`email_on_host_change` integer DEFAULT true NOT NULL,
	`email_on_cohost_add` integer DEFAULT true NOT NULL,
	`email_on_proposal_join` integer DEFAULT true NOT NULL,
	`email_on_proposal_comment` integer DEFAULT true NOT NULL,
	`email_on_session_comment` integer DEFAULT true NOT NULL,
	`email_on_profile_comment` integer DEFAULT true NOT NULL,
	`email_on_comment_thread` integer DEFAULT false NOT NULL,
	`email_on_meeting_request` integer DEFAULT true NOT NULL,
	`email_on_meeting_response` integer DEFAULT true NOT NULL,
	`email_on_session_heads_up` integer DEFAULT true NOT NULL,
	`email_on_attendee_count_reminder` integer DEFAULT true NOT NULL,
	`avatar_url` text,
	`profile_updated_at` text,
	`auth_protected` integer DEFAULT false NOT NULL,
	`password_hash` text,
	`username` text,
	`site_admin` integer DEFAULT false NOT NULL,
	`version` integer DEFAULT 1 NOT NULL,
	`profile_version` integer DEFAULT 1 NOT NULL
, `locale` text, `name_unconfirmed` integer DEFAULT false NOT NULL);
INSERT INTO "guests" VALUES('Ibd9CyIgcbBPPYGPI_rgK','Alice Test','alice@test.com','Frontend developer from Osaka. I love talking about **accessibility** and design systems — find me at the coffee machine.','She/Her','Osaka, Japan','[{"prompt":"Ask me about","answer":"Accessible design patterns and Japanese web typography"},{"prompt":"Offering","answer":"Code review swaps and coffee-machine debugging sessions"}]','["Japanese","English"]','[{"type":"website","value":"https://alice-test.example.com"},{"type":"telegram","value":"@alice_frontend"}]',1,1,1,1,1,1,1,0,1,1,1,1,'/media/avatars/Ibd9CyIgcbBPPYGPI_rgK.webp?v=1797488202686','2026-12-17T03:16:42.686Z',0,NULL,NULL,0,1,1,NULL,0);
INSERT INTO "guests" VALUES('XSPshEZ6ArEdGjiux2KtF','Bob Test','bob@test.com','Product manager and community organizer from Lagos. I run a local meetup on inclusive product design and I''m always looking for speakers.','He/Him','Lagos, Nigeria','[{"prompt":"Looking for","answer":"Speakers for an inclusive product design meetup back home"},{"prompt":"Offering","answer":"Feedback on your product roadmap over coffee"}]','["English","Yoruba"]','[{"type":"email","value":"bob.organizes@example.com"},{"type":"whatsapp","value":"+234 801 234 5678"}]',1,1,1,1,1,1,1,0,1,1,1,1,'/media/avatars/XSPshEZ6ArEdGjiux2KtF.webp?v=1797488202687','2026-12-16T08:16:42.687Z',0,NULL,NULL,0,1,1,NULL,0);
INSERT INTO "guests" VALUES('X_NPDomP_Zslg5iyUJs9m','Charlie Test','charlie@test.com','Data engineer from Guadalajara. Ask me about stream processing, or better yet, about my sourdough starter.','They/Them','Guadalajara, Mexico','[{"prompt":"Ask me about","answer":"Stream processing pipelines, or my sourdough starter"},{"prompt":"My weirdest skill","answer":"Naming Kafka topics that still make sense a year later"}]','["Spanish","English"]','[{"type":"discord","value":"charlie.streams"},{"type":"website","value":"https://charlie.dev"}]',1,1,1,1,1,1,1,0,1,1,1,1,'/media/avatars/X_NPDomP_Zslg5iyUJs9m.webp?v=1797488202688','2026-12-15T13:16:42.688Z',0,NULL,NULL,0,1,1,NULL,0);
INSERT INTO "guests" VALUES('BSrY9UEkcxZIE8FBWwE1c','Yuki Tanaka','yuki.tanaka@example.com',NULL,'He/Him',NULL,'[{"prompt":"Ask me about","answer":"Retro handheld consoles"}]',NULL,NULL,1,1,1,1,1,1,1,0,1,1,1,1,NULL,'2026-12-14T18:16:42.688Z',0,NULL,NULL,0,1,1,NULL,0);
INSERT INTO "guests" VALUES('rHCnnQdlYZb7G9fK1_Lfn','Amara Okafor','amara.okafor@example.com',NULL,NULL,NULL,NULL,NULL,NULL,1,1,1,1,1,1,1,0,1,1,1,1,NULL,NULL,0,NULL,NULL,0,1,1,NULL,0);
INSERT INTO "guests" VALUES('GYw1V6BkLI2hSYck-tSwT','Sofía Martínez','sofia.martinez@example.com',NULL,'She/Her',NULL,NULL,NULL,NULL,1,1,1,1,1,1,1,0,1,1,1,1,NULL,'2026-12-13T04:16:42.741Z',1,'scrypt$HkbsyQ6GHwL3y8tjTYh2zA==$SJ9XqVd3dfxDD52VaVPmpHJ22/Ho5hQzRWWRWIGXxE8=',NULL,0,1,1,NULL,0);
INSERT INTO "guests" VALUES('-fBX_k5XrRhC34ZkNM75j','Wei Chen','wei.chen@example.com','Platform engineer focused on developer experience.

Previously built CI tooling at a fintech startup in Shanghai. Ask me about `pipeline caching`.',NULL,'Shanghai, China','[{"prompt":"Ask me about","answer":"Build caching strategies that hold up under real CI load"}]','["Mandarin Chinese","English"]','[{"type":"telegram","value":"@weichen_dev"}]',1,1,1,1,1,1,1,0,1,1,1,1,'/media/avatars/-fBX_k5XrRhC34ZkNM75j.webp?v=1797488202689','2026-12-12T09:16:42.732Z',1,'scrypt$abGJAlyC4cmwkjNaA60PIw==$I5fDVsndVZswU9ej3mT+nkROWE3g5IXwykANjc0D09A=',NULL,0,1,1,NULL,0);
INSERT INTO "guests" VALUES('Uhhj8ixIeF9Y_Dz2pGFF8','Priya Sharma','priya.sharma@example.com','ML researcher from Bengaluru working on **fairness in recommendation systems**.

*First time at this conference* — say hi if you see me wandering around looking lost!','She/Her','Bengaluru, India','[{"prompt":"Ask me about","answer":"Fairness metrics for recommender systems"},{"prompt":"Looking for","answer":"A conference buddy — this is my first time here!"}]','["Hindi","Kannada","English"]','[{"type":"website","value":"https://priyasharma.example.com"}]',1,1,1,1,1,1,1,0,1,1,1,1,'/media/avatars/Uhhj8ixIeF9Y_Dz2pGFF8.webp?v=1797488202690','2026-12-11T14:16:42.690Z',0,NULL,NULL,0,1,1,NULL,0);
INSERT INTO "guests" VALUES('_GmKYSIJISF4foTVJSBof','Lars Eriksson','lars.eriksson@example.com','Backend developer from Gothenburg. In rough order of enthusiasm:

- Rust
- saunas
- Kubernetes (reluctantly)','He/Him','Gothenburg, Sweden','[{"prompt":"Offering","answer":"Strong opinions about Rust, mild opinions about saunas"}]','["Swedish","English"]','[{"type":"signal","value":"lars.eriksson.99"}]',1,1,1,1,1,1,1,0,1,1,1,1,'/media/avatars/_GmKYSIJISF4foTVJSBof.webp?v=1797488202694','2026-12-10T19:16:42.741Z',1,'scrypt$wmGEUImzY7OPXaG+prS9WQ==$/k4k3lKbKaPMudl9rJZ+FGq9p06hYbL0r2nyWYEbFEY=',NULL,0,1,1,NULL,0);
INSERT INTO "guests" VALUES('DoYUtQH20oljgJo5bivaE','Fatima Al-Farsi','fatima.alfarsi@example.com','Security engineer from Muscat. I break things *professionally* and fix them as a hobby. Happy to chat about threat modeling for small teams.',NULL,'Muscat, Oman','[{"prompt":"Ask me about","answer":"Threat modeling for teams too small to have a security hire"}]','["Arabic","English"]','[{"type":"email","value":"fatima.breaks.things@example.com"}]',1,1,1,1,1,1,1,0,1,1,1,1,'/media/avatars/DoYUtQH20oljgJo5bivaE.webp?v=1797488202694','2026-12-10T00:16:42.737Z',1,'scrypt$RKGK9oyRtXhMJIAEdWh+FA==$+sUL5Ruizz1SznVjE4D/VHLkZXMAtWxzG7rwf+LmIx4=',NULL,0,1,1,NULL,0);
INSERT INTO "guests" VALUES('cHBGN_qN-ND2eT0w-AT4O','Kwame Mensah','kwame.mensah@example.com','Founder of a small agritech company in Accra. Interested in offline-first apps and building for low-bandwidth environments.','He/Him','Accra, Ghana','[{"prompt":"Offering","answer":"War stories about building for 2G networks"}]','["Twi","English"]','[{"type":"whatsapp","value":"+233 24 555 0187"}]',1,1,1,1,1,1,1,0,1,1,1,1,'/media/avatars/cHBGN_qN-ND2eT0w-AT4O.webp?v=1797488202695','2026-12-09T05:16:42.759Z',1,'scrypt$AGeBfsj473s6BJDrrn7BNg==$E6XGV5iiTClm9yug4tb6w4brckF7PPu/G7KKKcWhJNU=',NULL,0,1,1,NULL,0);
INSERT INTO "guests" VALUES('n9YyeiaZO8dOXrw0twHet','Hiroshi Yamamoto','hiroshi.yamamoto@example.com','Embedded systems engineer. I make LEDs blink for a living and I''m not ashamed of it.',NULL,'Yokohama, Japan','[{"prompt":"My weirdest skill","answer":"Debugging a blinking LED by ear"}]','["Japanese"]',NULL,1,1,1,1,1,1,1,0,1,1,1,1,'/media/avatars/n9YyeiaZO8dOXrw0twHet.webp?v=1797488202696','2026-12-08T10:16:42.764Z',1,'scrypt$slcZdmTjWwlxkeLLwNGeWQ==$br7fWLwknKUpaLB7CNHxr/iqGCecEcqm+eC5z2MeoB0=',NULL,0,1,1,NULL,0);
INSERT INTO "guests" VALUES('8ZvIzaxtqVZ-ZIX3tJvkl','Aisha Diallo','aisha.diallo@example.com','UX researcher from Dakar, currently based in Berlin. I care deeply about research ethics and multilingual interfaces.','She/Her','Berlin, Germany','[{"prompt":"Ask me about","answer":"Research ethics for multilingual user studies"}]','["French","Wolof","English","German"]','[{"type":"website","value":"https://aishadiallo.example.com"},{"type":"other","label":"Mastodon","value":"@aisha@ux.social"}]',1,1,1,1,1,1,1,0,1,1,1,1,'/media/avatars/8ZvIzaxtqVZ-ZIX3tJvkl.webp?v=1797488202696','2026-12-07T15:16:42.768Z',1,'scrypt$bMZ/flGhRaFc/ymRcMYw8A==$3Jp08QT/CJyXzY8cZP2Ft3pVzkNC2t4fBFtOoqjvp2E=',NULL,0,1,1,NULL,0);
INSERT INTO "guests" VALUES('OLnjNXJ3TDcaT-sgt8YLr','Diego Fernández','diego.fernandez@example.com','Site reliability engineer from Buenos Aires. On-call survivor, incident retrospective enthusiast, tango dancer on weekends.',NULL,'Buenos Aires, Argentina','[{"prompt":"Offering","answer":"A rundown of the worst incident I ever caused, for entertainment purposes"}]','["Spanish","English"]','[{"type":"telegram","value":"@diego_sre"}]',1,1,1,1,1,1,1,0,1,1,1,1,'/media/avatars/OLnjNXJ3TDcaT-sgt8YLr.webp?v=1797488202696','2026-12-06T20:16:42.769Z',1,'scrypt$bIUgj66UxCC0MR1au1vVaw==$MH87TvdC83lFrF25EinER/fru6dP/t/UoTcoB4rcQic=',NULL,0,1,1,NULL,0);
INSERT INTO "guests" VALUES('SYc1V7FYFUVBg1VFbc3VC','Mei-Ling Wu','meiling.wu@example.com','Technical writer from Taipei. I turn engineering mumbling into documentation people actually read.','She/Her','Taipei, Taiwan','[{"prompt":"Ask me about","answer":"Turning a wall of Slack threads into docs people read"}]','["Mandarin Chinese","English"]',NULL,1,1,1,1,1,1,1,0,1,1,1,1,'/media/avatars/SYc1V7FYFUVBg1VFbc3VC.webp?v=1797488202696','2026-12-06T01:16:42.781Z',1,'scrypt$u/QUiLHaiYDE9GTxlY792w==$G5R8+vtXMxiNaFr0QBZ2XHIYxUi8kr+TKdb1O0fh6Bo=',NULL,0,1,1,NULL,0);
INSERT INTO "guests" VALUES('qIQvsRT24_9hQ3BaxOvW9','Olga Petrova','olga.petrova@example.com','Database internals nerd. If your query is slow I want to hear about it in excruciating detail.',NULL,'Novosibirsk, Russia','[{"prompt":"Offering","answer":"A very detailed opinion about your slow query, whether you want it or not"}]','["Russian","English"]','[{"type":"email","value":"olga.petrova.db@example.com"}]',1,1,1,1,1,1,1,0,1,1,1,1,'/media/avatars/qIQvsRT24_9hQ3BaxOvW9.webp?v=1797488202698','2026-12-05T06:16:42.786Z',1,'scrypt$LPVMRML8O5i9lMvahUlliQ==$dUAaBP3ghhT6rLzkwvpDE4dXKOFqy2yXKSnoc70dR4U=',NULL,0,1,1,NULL,0);
INSERT INTO "guests" VALUES('HVazLUHSOShv-AIt8bClb','Jean-Pierre Dubois','jeanpierre.dubois@example.com','Engineering manager from Lyon. Interested in sustainable pace, team topologies, and where to find decent cheese near the venue.','He/Him','Lyon, France','[{"prompt":"Looking for","answer":"Cheese recommendations near the venue"}]','["French","English"]','[{"type":"whatsapp","value":"+33 6 12 34 56 78"}]',1,1,1,1,1,1,1,0,1,1,1,1,'/media/avatars/HVazLUHSOShv-AIt8bClb.webp?v=1797488202698','2026-12-04T11:16:42.698Z',0,NULL,NULL,0,1,1,NULL,0);
INSERT INTO "guests" VALUES('W0TYmfMm6AvjO6yMwi_WA','Thabo Ndlovu','thabo.ndlovu@example.com','Full-stack developer from Johannesburg working in civic tech. Building tools that help people navigate public services.',NULL,'Johannesburg, South Africa','[{"prompt":"Ask me about","answer":"Building civic tech that survives contact with real government data"}]','["Zulu","English"]',NULL,1,1,1,1,1,1,1,0,1,1,1,1,'/media/avatars/W0TYmfMm6AvjO6yMwi_WA.webp?v=1797488202699','2026-12-03T16:16:42.699Z',0,NULL,NULL,0,1,1,NULL,0);
INSERT INTO "guests" VALUES('Ck9MB_97Cn6vz7iqrwC0H','Anna Kowalska','anna.kowalska@example.com','QA engineer from Kraków. I find the bugs you swore were impossible.

Also: board game collector, **200+ and counting**.','She/Her','Kraków, Poland','[{"prompt":"Offering","answer":"Trades: I''ll find your worst bug for a board game recommendation"}]','["Polish","English"]','[{"type":"discord","value":"anna.qa"}]',1,1,1,1,1,1,1,0,1,1,1,1,'/media/avatars/Ck9MB_97Cn6vz7iqrwC0H.webp?v=1797488202699','2026-12-02T21:16:42.699Z',0,NULL,NULL,0,1,1,NULL,0);
INSERT INTO "guests" VALUES('8kxGaBDGIDf182n_zdpjU','Mohammed El-Sayed','mohammed.elsayed@example.com','Cloud architect from Cairo. Recovering microservices maximalist — ask me about the monolith we happily went back to.',NULL,'Cairo, Egypt','[{"prompt":"A hill I will die on","answer":"Boring architecture beats clever architecture, every time"}]','["Arabic","English"]',NULL,1,1,1,1,1,1,1,0,1,1,1,1,'/media/avatars/8kxGaBDGIDf182n_zdpjU.webp?v=1797488202701','2026-12-02T02:16:42.701Z',0,NULL,NULL,0,1,1,NULL,0);
INSERT INTO "guests" VALUES('USzb5derH-afYF1aiK5FP','Isabella Rossi','isabella.rossi@example.com','Design lead from Milan. I bridge the gap between Figma and production, one design token at a time.','She/Her','Milan, Italy','[{"prompt":"Ask me about","answer":"Getting design tokens to survive contact with production"}]','["English","French"]','[{"type":"website","value":"https://isabellarossi.example.com"}]',1,1,1,1,1,1,1,0,1,1,1,1,'/media/avatars/USzb5derH-afYF1aiK5FP.webp?v=1797488202702','2026-12-01T07:16:42.702Z',0,NULL,NULL,0,1,1,NULL,0);
INSERT INTO "guests" VALUES('KJLyTDyiMNjduLdyu_tq3','Min-jun Kim','minjun.kim@example.com','Game developer from Seoul, moonlighting in web tech. Fascinated by real-time collaboration and CRDTs.','They/Them','Seoul, South Korea','[{"prompt":"Currently obsessed with","answer":"CRDTs, and why conflict-free replication is harder than it sounds"}]','["Korean","English"]','[{"type":"discord","value":"minjunkim"}]',1,1,1,1,1,1,1,0,1,1,1,1,'/media/avatars/KJLyTDyiMNjduLdyu_tq3.webp?v=1797488202702','2026-11-30T12:16:42.702Z',0,NULL,NULL,0,1,1,NULL,0);
INSERT INTO "guests" VALUES('KO_gt-EloHeTuSzM8E9f4','Carlos Silva','carlos.silva@example.com','DevOps engineer from Porto. I automate myself out of a job roughly once a year and somehow still have one.',NULL,'Porto, Portugal','[{"prompt":"Offering","answer":"A talk about automating yourself out of a job, repeatedly"}]','["Portuguese","English"]',NULL,1,1,1,1,1,1,1,0,1,1,1,1,'/media/avatars/KO_gt-EloHeTuSzM8E9f4.webp?v=1797488202702','2026-11-29T17:16:42.702Z',0,NULL,NULL,0,1,1,NULL,0);
INSERT INTO "guests" VALUES('VoniPKunQy6yVD3Is_tWy','Nadia Haddad','nadia.haddad@example.com','Mobile developer from Beirut. Flutter by day, native by necessity. Organizer of a local women-in-tech mentoring circle.','She/Her','Beirut, Lebanon','[{"prompt":"Looking for","answer":"Mentors and mentees for a women-in-tech circle back home"}]','["Arabic","French","English"]','[{"type":"other","label":"Instagram","value":"@nadia.builds"}]',1,1,1,1,1,1,1,0,1,1,1,1,NULL,'2026-11-28T22:16:42.702Z',0,NULL,NULL,0,1,1,NULL,0);
INSERT INTO "guests" VALUES('1PfhH4CZsXP0dWT4I8C7l','Freya Nielsen','freya.nielsen@example.com','Accessibility consultant from Copenhagen. Screen reader power user. I will happily audit your conference talk slides.',NULL,'Copenhagen, Denmark','[{"prompt":"Offering","answer":"A free accessibility pass on your slides — bring your laptop"}]','["Danish","English"]','[{"type":"email","value":"freya.a11y@example.com"}]',1,1,1,1,1,1,1,0,1,1,1,1,NULL,'2026-11-28T03:16:42.702Z',0,NULL,NULL,0,1,1,NULL,0);
INSERT INTO "guests" VALUES('cta8BePVC0IMNlQglRtP3','Arjun Nair','arjun.nair@example.com','Distributed systems engineer from Kochi. Currently obsessed with consensus protocols and filter coffee, in that order.','He/Him','Kochi, India','[{"prompt":"Currently obsessed with","answer":"Consensus protocols, and where filter coffee ranks among them"}]','["Malayalam","English"]',NULL,1,1,1,1,1,1,1,0,1,1,1,1,NULL,'2026-11-27T08:16:42.702Z',0,NULL,NULL,0,1,1,NULL,0);
INSERT INTO "guests" VALUES('L5bvB1Clw2aUDkC-1ZW7q','Elif Yılmaz','elif.yilmaz@example.com','Computer science student from Istanbul, here on a scholarship ticket. Excited about everything, please recommend me sessions!',NULL,'Istanbul, Turkey','[{"prompt":"Looking for","answer":"Session recommendations — I''m new here and excited about everything"}]','["Turkish","English"]',NULL,1,1,1,1,1,1,1,0,1,1,1,1,NULL,'2026-11-26T13:16:42.702Z',0,NULL,NULL,0,1,1,NULL,0);
INSERT INTO "guests" VALUES('qwZrVLGY39oRNpaLI_b_W','Samuel Adeyemi','samuel.adeyemi@example.com','Backend engineer from Ibadan working on payment infrastructure across West Africa.',NULL,'Ibadan, Nigeria',NULL,'["Yoruba","English"]',NULL,1,1,1,1,1,1,1,0,1,1,1,1,NULL,'2026-11-25T18:16:42.702Z',0,NULL,NULL,0,1,1,NULL,0);
INSERT INTO "guests" VALUES('yJkqLlnQTJEgN0Ieh3Pdo','Linh Nguyen','linh.nguyen@example.com','Freelance web developer from Ho Chi Minh City. Jamstack fan, static site generator connoisseur, occasional conference speaker.','They/Them','Ho Chi Minh City, Vietnam','[{"prompt":"Offering","answer":"Static site generator recommendations, unsolicited and opinionated"}]','["Vietnamese","English"]','[{"type":"telegram","value":"@linh_jamstack"}]',1,1,1,1,1,1,1,0,1,1,1,1,NULL,'2026-11-24T23:16:42.702Z',0,NULL,NULL,0,1,1,NULL,0);
INSERT INTO "guests" VALUES('4fGv9zDzPXyQpDe4jQ_70','Marta Horvat','marta.horvat@example.com','Agile coach from Zagreb. Yes, we can talk about whether estimates are worth it. No, we won''t agree.',NULL,'Zagreb, Croatia','[{"prompt":"A hill I will die on","answer":"Estimates are a communication tool, not a promise"}]','["Croatian","English"]',NULL,1,1,1,1,1,1,1,0,1,1,1,1,NULL,'2026-11-24T04:16:42.702Z',0,NULL,NULL,0,1,1,NULL,0);
INSERT INTO "guests" VALUES('BZ23uqNMkLDZ2rK-GsStj','Dmitri Volkov','dmitri.volkov@example.com','Compiler engineer. I read language specs for fun and I''m told this is concerning.',NULL,NULL,'[{"prompt":"My weirdest skill","answer":"Reading language specs for fun, apparently"}]',NULL,NULL,1,1,1,1,1,1,1,0,1,1,1,1,NULL,'2026-11-23T09:16:42.702Z',0,NULL,NULL,0,1,1,NULL,0);
INSERT INTO "guests" VALUES('xzM-HYQWQnnH0w2-UQQc4','Chiara Bianchi','chiara.bianchi@example.com','Data scientist from Bologna working in public health. Interested in reproducible research and open data.','She/Her','Bologna, Italy','[{"prompt":"Ask me about","answer":"Making public health research reproducible without a data team"}]',NULL,'[{"type":"website","value":"https://chiarabianchi.example.com"}]',1,1,1,1,1,1,1,0,1,1,1,1,NULL,'2026-11-22T14:16:42.702Z',0,NULL,NULL,0,1,1,NULL,0);
INSERT INTO "guests" VALUES('7n9bYYbbKJ086SrolrJqU','Zanele Khumalo','zanele.khumalo@example.com','Frontend developer from Durban. CSS is my love language. Currently deep-diving into container queries.',NULL,'Durban, South Africa','[{"prompt":"Offering","answer":"Container query wizardry, upon request"}]','["Zulu","English"]',NULL,1,1,1,1,1,1,1,0,1,1,1,1,NULL,'2026-11-21T19:16:42.702Z',0,NULL,NULL,0,1,1,NULL,0);
INSERT INTO "guests" VALUES('mURayqs3bqWVDMphcHHYE','Rafael Souza','rafael.souza@example.com','Engineering lead from São Paulo. I care about:

1. Mentoring junior devs
2. Building teams where questions are welcome
3. Coffee, not necessarily in that order',NULL,'São Paulo, Brazil','[{"prompt":"Offering","answer":"Mentoring conversations for junior devs finding their footing"}]','["Portuguese","English"]','[{"type":"website","value":"https://rafaelsouza.example.com"}]',1,1,1,1,1,1,1,0,1,1,1,1,NULL,'2026-11-21T00:16:42.702Z',0,NULL,NULL,0,1,1,NULL,0);
INSERT INTO "guests" VALUES('KMth5PQ150oKCinadAETH','Hana Kobayashi','hana.kobayashi@example.com','# Hi, I''m Hana!

Developer advocate based in Kyoto. I write tutorials, give talks, and collect conference stickers *competitively*.','She/Her','Kyoto, Japan','[{"prompt":"I collect","answer":"Conference stickers, competitively"}]','["Japanese","English"]','[{"type":"website","value":"https://hanakobayashi.example.com"},{"type":"other","label":"Bluesky","value":"@hanak.dev"}]',1,1,1,1,1,1,1,0,1,1,1,1,'/media/avatars/KMth5PQ150oKCinadAETH.webp?v=1797488202703','2026-11-20T05:16:42.703Z',0,NULL,NULL,0,1,1,NULL,0);
INSERT INTO "guests" VALUES('KBxUc_Z-L8g-qCQ6dt58Q','Tereza Nováková','tereza.novakova@example.com','Open source maintainer from Prague — see [my projects](https://github.example.com/tereza). Ask me about sustainable maintainership, or just send `git help`, either works.',NULL,'Prague, Czechia','[{"prompt":"Ask me about","answer":"Sustainable maintainership for projects that outlive their funding"}]','["Czech","English"]','[{"type":"website","value":"https://github.example.com/tereza"}]',1,1,1,1,1,1,1,0,1,1,1,1,NULL,'2026-11-19T10:16:42.703Z',0,NULL,NULL,0,1,1,NULL,0);
INSERT INTO "guests" VALUES('wOarMxmCKkJt5mNNAtULo','Ahmad Karimi','ahmad.karimi@example.com','Software engineer from Tehran, now in Amsterdam. Working on developer tooling and learning Dutch, slowly.','He/Him','Amsterdam, Netherlands','[{"prompt":"Currently obsessed with","answer":"Developer tooling, and slowly learning Dutch"}]','["Persian","Dutch","English"]',NULL,1,1,1,1,1,1,1,0,1,1,1,1,NULL,'2026-11-18T15:16:42.703Z',0,NULL,NULL,0,1,1,NULL,0);
INSERT INTO "guests" VALUES('yjUc8mIHHHAPhmuZhFc9g','Maria Papadopoulou','maria.papadopoulou@example.com','Tech lead from Thessaloniki. Legacy code whisperer. Strong opinions on testing, loosely held on everything else.',NULL,'Thessaloniki, Greece','[{"prompt":"Offering","answer":"Loosely held opinions on everything except testing"}]','["Greek","English"]',NULL,1,1,1,1,1,1,1,0,1,1,1,1,NULL,'2026-11-17T20:16:42.703Z',0,NULL,NULL,0,1,1,NULL,0);
INSERT INTO "guests" VALUES('BvX0eMk9GexWC0a8pVXXD','Mateo Quispe','mateo.quispe@example.com',NULL,NULL,NULL,NULL,NULL,NULL,1,1,1,1,1,1,1,0,1,1,1,1,NULL,NULL,0,NULL,NULL,0,1,1,NULL,0);
INSERT INTO "guests" VALUES('pkFEiBJvjuE-VnVLNDvSF','Leilani Kahale','leilani.kahale@example.com',NULL,'She/They',NULL,NULL,NULL,NULL,1,1,1,1,1,1,1,0,1,1,1,1,NULL,'2026-11-16T06:16:42.703Z',0,NULL,NULL,0,1,1,NULL,0);
INSERT INTO "guests" VALUES('qfDYGGsmswRGDZNuxmLds','Site Admin','site.admin@example.com',NULL,NULL,NULL,NULL,NULL,NULL,1,1,1,1,1,1,1,0,1,1,1,1,NULL,NULL,1,'scrypt$INLD9rCujhq9YxNZVGhDJQ==$m3IgSepaDVS4hsYZpE7I3G8wLcsqTyklgGfdNPQH76I=','site-admin',1,1,1,NULL,0);
CREATE TABLE `session_marks` (
	`guest_id` text NOT NULL,
	`session_id` text NOT NULL,
	`kind` text NOT NULL,
	`created_at` text NOT NULL,
	PRIMARY KEY(`guest_id`, `session_id`),
	FOREIGN KEY (`guest_id`) REFERENCES `guests`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`session_id`) REFERENCES `sessions`(`id`) ON UPDATE no action ON DELETE cascade
);
CREATE TABLE `shared_moments` (
	`id` text PRIMARY KEY NOT NULL,
	`day_id` text NOT NULL,
	`title` text NOT NULL,
	`description` text DEFAULT '' NOT NULL,
	`start` text NOT NULL,
	`end` text NOT NULL,
	FOREIGN KEY (`day_id`) REFERENCES `days`(`id`) ON UPDATE no action ON DELETE cascade
);
INSERT INTO "shared_moments" VALUES('7QtJrWM9pqCG7TBPzRcJ2','VU7xig7sF31bCWvDvLZLc','Opening keynote','Everyone in the first room','2026-12-31T08:30:00.000Z','2026-12-31T09:30:00.000Z');
INSERT INTO "shared_moments" VALUES('lq3kMf8OEwwFrWy0BFjlR','VU7xig7sF31bCWvDvLZLc','Coffee & cake','In the foyer','2026-12-31T14:30:00.000Z','2026-12-31T15:00:00.000Z');
INSERT INTO "shared_moments" VALUES('EpuO-Tbgez5x4y4LXeELg','GPPeeBPvkBQHyGzETJkAr','Coffee & cake','In the foyer','2027-01-01T14:30:00.000Z','2027-01-01T15:00:00.000Z');
INSERT INTO "shared_moments" VALUES('IWdiXhRkhXOsRDCaEmNP_','WDaVL4eFwVym_XtIwVc9Q','Coffee & cake','In the foyer','2027-01-02T14:30:00.000Z','2027-01-02T15:00:00.000Z');
CREATE TABLE `meeting_nudges` (
	`event_id` text NOT NULL,
	`asker_id` text NOT NULL,
	`recipient_id` text NOT NULL,
	`created_at` text NOT NULL,
	`answered_at` text,
	FOREIGN KEY (`event_id`) REFERENCES `events`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`asker_id`) REFERENCES `guests`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`recipient_id`) REFERENCES `guests`(`id`) ON UPDATE no action ON DELETE cascade
);
CREATE TABLE `event_labels` (
	`id` text PRIMARY KEY NOT NULL,
	`event_id` text NOT NULL,
	`name` text NOT NULL,
	`description` text DEFAULT '' NOT NULL,
	`color` text NOT NULL,
	`position` integer NOT NULL,
	FOREIGN KEY (`event_id`) REFERENCES `events`(`id`) ON UPDATE no action ON DELETE cascade
);
INSERT INTO "event_labels" VALUES('hP23vZxAQ1ujo8SwdaeRW','TJSQFpy1wN-9VagRiHCmw','Organizer','Runs this event. Ask them about anything, from rooms to the schedule.','red',0);
INSERT INTO "event_labels" VALUES('2WhpSPnxE5lqO1wTCbLd4','TJSQFpy1wN-9VagRiHCmw','Photographer','Takes photos in sessions. Tell them if you''d rather not be in a picture.','blue',1);
INSERT INTO "event_labels" VALUES('Emj7FY6phAPJ4rhmBBm6F','TJSQFpy1wN-9VagRiHCmw','Welfare','Talk to them, in confidence, if something feels wrong or you need help.','green',2);
INSERT INTO "event_labels" VALUES('ocNS6m8al9aIuaN7dcJR5','mr0uNQ8bqaeVzhlPHpsZ7','Organizer','Runs this event. Ask them about anything, from rooms to the schedule.','red',0);
INSERT INTO "event_labels" VALUES('k51Mmk8JrX4Mb224fILiE','mr0uNQ8bqaeVzhlPHpsZ7','Photographer','Takes photos in sessions. Tell them if you''d rather not be in a picture.','blue',1);
INSERT INTO "event_labels" VALUES('FaxJtNArMnskGu5r3KxIn','mr0uNQ8bqaeVzhlPHpsZ7','Welfare','Talk to them, in confidence, if something feels wrong or you need help.','green',2);
INSERT INTO "event_labels" VALUES('qZvz7LbZDXfx4ZSDD1ABN','qSMG7pCQ91qQ2VfZblwK7','Organizer','Runs this event. Ask them about anything, from rooms to the schedule.','red',0);
INSERT INTO "event_labels" VALUES('lne5cvQ6pYBcxVAsLet1o','qSMG7pCQ91qQ2VfZblwK7','Photographer','Takes photos in sessions. Tell them if you''d rather not be in a picture.','blue',1);
INSERT INTO "event_labels" VALUES('Tr6GA5fnZZAIjqw7qTbOO','qSMG7pCQ91qQ2VfZblwK7','Welfare','Talk to them, in confidence, if something feels wrong or you need help.','green',2);
CREATE TABLE `guest_labels` (
	`event_label_id` text NOT NULL,
	`guest_id` text NOT NULL,
	PRIMARY KEY(`event_label_id`, `guest_id`),
	FOREIGN KEY (`event_label_id`) REFERENCES `event_labels`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`guest_id`) REFERENCES `guests`(`id`) ON UPDATE no action ON DELETE cascade
);
INSERT INTO "guest_labels" VALUES('hP23vZxAQ1ujo8SwdaeRW','cHBGN_qN-ND2eT0w-AT4O');
INSERT INTO "guest_labels" VALUES('2WhpSPnxE5lqO1wTCbLd4','OLnjNXJ3TDcaT-sgt8YLr');
INSERT INTO "guest_labels" VALUES('Emj7FY6phAPJ4rhmBBm6F','L5bvB1Clw2aUDkC-1ZW7q');
INSERT INTO "guest_labels" VALUES('ocNS6m8al9aIuaN7dcJR5','n9YyeiaZO8dOXrw0twHet');
INSERT INTO "guest_labels" VALUES('k51Mmk8JrX4Mb224fILiE','8ZvIzaxtqVZ-ZIX3tJvkl');
INSERT INTO "guest_labels" VALUES('FaxJtNArMnskGu5r3KxIn','GYw1V6BkLI2hSYck-tSwT');
INSERT INTO "guest_labels" VALUES('qZvz7LbZDXfx4ZSDD1ABN','-fBX_k5XrRhC34ZkNM75j');
INSERT INTO "guest_labels" VALUES('qZvz7LbZDXfx4ZSDD1ABN','rHCnnQdlYZb7G9fK1_Lfn');
INSERT INTO "guest_labels" VALUES('lne5cvQ6pYBcxVAsLet1o','_GmKYSIJISF4foTVJSBof');
INSERT INTO "guest_labels" VALUES('Tr6GA5fnZZAIjqw7qTbOO','DoYUtQH20oljgJo5bivaE');
CREATE TABLE "profile_comments" (
	`comment_id` text PRIMARY KEY NOT NULL,
	`profile_id` text NOT NULL,
	`event_id` text NOT NULL,
	FOREIGN KEY (`comment_id`) REFERENCES `comments`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`profile_id`) REFERENCES `guests`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`event_id`) REFERENCES `events`(`id`) ON UPDATE no action ON DELETE cascade
);
CREATE UNIQUE INDEX `votes_proposal_guest_unique` ON `votes` (`proposal_id`,`guest_id`);
CREATE UNIQUE INDEX `events_slug_unique` ON `events` (`slug`);
CREATE UNIQUE INDEX `rsvps_session_guest_unique` ON `rsvps` (`session_id`,`guest_id`);
CREATE INDEX `proposal_comments_proposal_idx` ON `proposal_comments` (`proposal_id`);
CREATE INDEX `comment_likes_guest_idx` ON `comment_likes` (`guest_id`);
CREATE INDEX `session_comments_session_idx` ON `session_comments` (`session_id`);
CREATE INDEX `meeting_availability_slot_idx` ON `meeting_availability` (`event_id`,`slot_start`);
CREATE INDEX `meeting_points_event_idx` ON `meeting_points` (`event_id`);
CREATE INDEX `meetings_event_requester_idx` ON `meetings` (`event_id`,`requester_id`);
CREATE INDEX `meetings_event_recipient_idx` ON `meetings` (`event_id`,`recipient_id`);
CREATE INDEX `notifications_guest_created_idx` ON `notifications` (`guest_id`,`created_at`);
CREATE INDEX `notifications_guest_read_idx` ON `notifications` (`guest_id`,`read_at`);
CREATE UNIQUE INDEX `meetings_no_duplicate_request` ON `meetings` (`event_id`,`requester_id`,`recipient_id`,`slot_start`) WHERE "meetings"."status" in ('pending', 'accepted');
CREATE UNIQUE INDEX `push_subscriptions_endpoint_unique` ON `push_subscriptions` (`endpoint`);
CREATE INDEX `push_subscriptions_guest_idx` ON `push_subscriptions` (`guest_id`);
CREATE INDEX `session_reminders_session_idx` ON `session_reminders` (`session_id`);
CREATE INDEX `location_unavailability_event_idx` ON `location_unavailability` (`event_id`);
CREATE UNIQUE INDEX `changes_id_unique` ON `changes` (`id`);
CREATE INDEX `changes_event_seq_idx` ON `changes` (`event_id`,`seq`);
CREATE INDEX `changes_subject_idx` ON `changes` (`subject_type`,`subject_id`,`seq`);
CREATE INDEX `deliveries_due_idx` ON `deliveries` (`sent_at`,`abandoned_at`);
CREATE INDEX `deliveries_guest_idx` ON `deliveries` (`guest_id`);
CREATE INDEX `idempotency_keys_created_at_idx` ON `idempotency_keys` (`created_at`);
CREATE INDEX `login_sessions_guest_idx` ON `login_sessions` (`guest_id`);
CREATE INDEX `login_sessions_expires_idx` ON `login_sessions` (`expires_at`);
CREATE UNIQUE INDEX `join_tokens_guest_event` ON `join_tokens` (`guest_id`,`event_id`);
CREATE INDEX `event_guests_guest_idx` ON `event_guests` (`guest_id`);
CREATE UNIQUE INDEX `guests_email_unique` ON `guests` (lower("email"));
CREATE UNIQUE INDEX `guests_username_unique` ON `guests` (`username`);
CREATE INDEX `votes_guest_idx` ON `votes` (`guest_id`);
CREATE INDEX `votes_proposal_choice_idx` ON `votes` (`proposal_id`,`choice`);
CREATE INDEX `shared_moments_day_idx` ON `shared_moments` (`day_id`);
CREATE UNIQUE INDEX `meeting_nudges_no_duplicate` ON `meeting_nudges` (`event_id`,`asker_id`,`recipient_id`);
CREATE INDEX `meeting_nudges_recipient_idx` ON `meeting_nudges` (`event_id`,`recipient_id`);
CREATE INDEX `event_labels_event_idx` ON `event_labels` (`event_id`);
CREATE INDEX `guest_labels_guest_idx` ON `guest_labels` (`guest_id`);
CREATE UNIQUE INDEX `events_link_token_unique` ON `events` (`link_token`);
CREATE UNIQUE INDEX `events_kiosk_token_unique` ON `events` (`kiosk_token`);
CREATE INDEX `profile_comments_profile_idx` ON `profile_comments` (`profile_id`,`event_id`);
COMMIT;
