// import { supabase } from "./client.ts";

// type Community = {
//   id: number;
//   name: string;
//   description: string;
//   created_at: string;
// };

// type Post = {
//   id: number;
//   title: string;
//   content: string;
//   image_url: string | null;
//   avatar_url: string | null;
//   community_id: number;
//   created_at: string;
// };

// export async function seedDatabase(): Promise<void> {
//   console.log("🌱 Seeding database...");

//   // 1. COMMUNITIES (ANIME & GAMING)
//   const { data: communities, error: cError } = await supabase
//     .from("communities")
//     .insert<Partial<Community>[]>([
//       {
//         name: "Anime Hub",
//         description: "All things anime, manga & weeb culture",
//       },
//       {
//         name: "Gaming Central",
//         description: "PC, console, esports & gaming news",
//       },
//     ])
//     .select();

//   if (cError || !communities) {
//     console.error("❌ Communities error:", cError);
//     return;
//   }

//   console.log("✅ Communities seeded");

//   // 2. POSTS
//   const { data: posts, error: pError } = await supabase
//     .from("posts")
//     .insert([
//       // 🔥 ANIME
//       {
//         title: "Attack on Titan’s ending still messes with me",
//         content:
//           "I finished Attack on Titan months ago and I still catch myself replaying that final stretch in my head. The music, the choices, the consequences — everything felt heavy in a way most shows never manage to pull off.\n\nI know the ending is controversial and people are split, but I actually liked that it wasn’t clean or comfortable. It felt earned, even if it hurt. Curious if time changed how you feel about it too.",
//         image_url: "https://picsum.photos/400?1",
//         avatar_url: "https://i.pravatar.cc/150?img=11",
//         community_id: communities[0].id,
//       },
//       {
//         title:
//           "What anime would you show to someone who thinks anime is cringe?",
//         content:
//           "Trying to convince my friend to give anime a real chance. He thinks it’s all screaming, power-ups, and exaggerated dialogue.\n\nI want something grounded, emotional, and not too long. Something that proves anime can tell serious stories. What’s your go-to recommendation for people like this?",
//         image_url: "https://picsum.photos/400?2",
//         avatar_url: "https://i.pravatar.cc/150?img=12",
//         community_id: communities[0].id,
//       },
//       {
//         title: "Demon Slayer animation raised the bar unfairly",
//         content:
//           "Every time a new season drops, it feels like the entire industry gets exposed. The lighting, fluidity, camera movement — it’s absurd how good it looks.\n\nNow I watch other seasonal anime and can’t help but feel disappointed even if the story is decent. Demon Slayer kind of ruined me visually.",
//         image_url: "https://picsum.photos/400?3",
//         avatar_url: "https://i.pravatar.cc/150?img=13",
//         community_id: communities[0].id,
//       },
//       {
//         title: "Do you think One Piece can actually stick the ending?",
//         content:
//           "Over 20 years of buildup. Hundreds of mysteries. Dozens of emotional payoffs waiting to happen.\n\nPart of me believes Oda will absolutely deliver something legendary. Another part of me is terrified it won’t live up to expectations simply because expectations are impossible at this point. Manga readers, how confident are you?",
//         image_url: "https://picsum.photos/400?4",
//         avatar_url: "https://i.pravatar.cc/150?img=14",
//         community_id: communities[0].id,
//       },

//       // 🎮 GAMING
//       {
//         title: "GTA 6 is going to destroy my GPU and my free time",
//         content:
//           "Every new leak just makes the wait worse. If even half of what we’ve seen is real, this is going to be the biggest open world game ever.\n\nMy only fear is optimization. I’m not trying to play at 30 FPS after waiting a decade for this game. Anyone else already planning their hardware upgrades?",
//         image_url: "https://picsum.photos/400?5",
//         avatar_url: "https://i.pravatar.cc/150?img=15",
//         community_id: communities[1].id,
//       },
//       {
//         title: "Elden Ring DLC humbled me immediately",
//         content:
//           "I went in confident. Max level. Overpowered build. Thought I was ready.\n\nTen minutes later I’m screaming at my screen, questioning every life choice that led me here. FromSoft really said ‘no safe spaces’ with this DLC and I respect it.",
//         image_url: "https://picsum.photos/400?6",
//         avatar_url: "https://i.pravatar.cc/150?img=16",
//         community_id: communities[1].id,
//       },
//       {
//         title: "Are battle passes slowly killing gaming?",
//         content:
//           "Not saying all of them are bad, but it’s exhausting seeing every game turn into a second job. Daily quests, weekly resets, FOMO cosmetics.\n\nGames used to feel like an escape. Now they feel like another thing demanding productivity. Am I just old?",
//         image_url: "https://picsum.photos/400?7",
//         avatar_url: "https://i.pravatar.cc/150?img=17",
//         community_id: communities[1].id,
//       },
//       {
//         title: "I miss when games shipped finished",
//         content:
//           "Day one patches bigger than the base game. Roadmaps instead of content. Paid DLC fixing things that should’ve existed at launch.\n\nI know development is harder now, but it still feels like players are being used as unpaid beta testers.",
//         image_url: "https://picsum.photos/400?8",
//         avatar_url: "https://i.pravatar.cc/150?img=18",
//         community_id: communities[1].id,
//       },

//       // 🔁 ANIME + GAMING CULTURE
//       {
//         title: "Anime games deserve way better treatment",
//         content:
//           "Some of the biggest IPs in the world get recycled into low-effort arena fighters every few years, and it’s exhausting.\n\nNaruto, DBZ, One Piece — these worlds deserve deep RPGs, not just flashy ultimates and fanservice. We keep buying them though, so maybe this is our fault.",
//         image_url: "https://picsum.photos/400?9",
//         avatar_url: "https://i.pravatar.cc/150?img=19",
//         community_id: communities[1].id,
//       },
//       {
//         title: "Sub vs dub discourse refuses to die",
//         content:
//           "Every year, same arguments. Same insults. Same screenshots. At this point it feels like people argue about it more than they actually watch anime.\n\nJust let people enjoy things the way they want.",
//         image_url: "https://picsum.photos/400?10",
//         avatar_url: "https://i.pravatar.cc/150?img=20",
//         community_id: communities[0].id,
//       },
//       {
//         title: "Esports money feels unreal now",
//         content:
//           "Some teenagers are signing contracts worth more than my entire lifetime earnings so far, just for being cracked at one game.\n\nI’m not hating — I’m just amazed how fast gaming turned into a global industry with real money behind it.",
//         image_url: "https://picsum.photos/400?11",
//         avatar_url: "https://i.pravatar.cc/150?img=21",
//         community_id: communities[1].id,
//       },
//       {
//         title: "Anime burnout is real and nobody talks about it",
//         content:
//           "There was a time I could binge 20 episodes in a day without blinking. Now I struggle to finish a single cour.\n\nNot sure if it’s age, stress, or just oversaturation — but it’s weird falling out of love with something that used to mean everything to you.",
//         image_url: "https://picsum.photos/400?12",
//         avatar_url: "https://i.pravatar.cc/150?img=22",
//         community_id: communities[0].id,
//       },
//     ])
//     .select();

//   if (pError || !posts) {
//     console.error("❌ Posts error:", pError);
//     return;
//   }

//   console.log(`✅ ${posts.length} Posts seeded`);

//   // 3. COMMENTS
//   const users = [
//     { id: "u1", name: "Alex" },
//     { id: "u2", name: "Jamie" },
//     { id: "u3", name: "Chris" },
//     { id: "u4", name: "Morgan" },
//     { id: "u5", name: "Taylor" },
//     { id: "u6", name: "Jordan" },
//     { id: "u7", name: "Riley" },
//     { id: "u8", name: "Casey" },
//     { id: "u9", name: "Drew" },
//   ];

//   const commentPool = [
//     "This is actually a great take.",
//     "Hard disagree but I respect it.",
//     "This happened to me last week 💀",
//     "Can confirm, same experience here.",
//     "You just described my entire career.",
//     "This should be higher up.",
//     "Underrated opinion.",
//     "I tried this and it completely broke my app.",
//     "This is the way.",
//     "People really underestimate this.",
//     "Absolute facts.",
//     "This aged way too well.",
//     "No lies detected.",
//     "Skill issue tbh.",
//     "This is why I love this community.",
//   ];

//   function randomItem<T>(arr: T[]): T {
//     return arr[Math.floor(Math.random() * arr.length)];
//   }

//   function randomInt(min: number, max: number): number {
//     return Math.floor(Math.random() * (max - min + 1)) + min;
//   }

//   // 3. AUTO-GENERATE COMMENTS & NESTED REPLIES
//   let allVotes: any[] = [];

//   for (const post of posts) {
//     const commentCount = randomInt(5, 12);
//     const commentsToInsert: any[] = [];

//     for (let i = 0; i < commentCount; i++) {
//       const user = randomItem(users);

//       commentsToInsert.push({
//         post_id: post.id,
//         content: randomItem(commentPool),
//         user_id: user.id,
//         author: user.name,
//       });
//     }

//     const { data: insertedComments, error: commentError } = await supabase
//       .from("comments")
//       .insert(commentsToInsert)
//       .select();

//     if (commentError || !insertedComments) {
//       console.error("❌ Comment seeding error:", commentError);
//       continue;
//     }

//     // ✅ ADD NESTED REPLIES (50% of comments get a reply)
//     const replies: any[] = [];

//     insertedComments.forEach((parent) => {
//       if (Math.random() > 0.5) {
//         const user = randomItem(users);

//         replies.push({
//           post_id: post.id,
//           parent_comment_id: parent.id,
//           content: randomItem(commentPool),
//           user_id: user.id,
//           author: user.name,
//         });
//       }
//     });

//     if (replies.length > 0) {
//       const { error: replyError } = await supabase
//         .from("comments")
//         .insert(replies);

//       if (replyError) {
//         console.error("❌ Reply seeding error:", replyError);
//       }
//     }

//     console.log(
//       `✅ ${insertedComments.length} comments added to post ${post.id}`
//     );

//     // 4. AUTO-GENERATE LIKES & DISLIKES
//     const voteUsers = [...users]
//       .sort(() => Math.random() - 0.5)
//       .slice(0, randomInt(3, users.length));

//     for (const user of voteUsers) {
//       allVotes.push({
//         post_id: post.id,
//         user_id: user.id,
//         vote: Math.random() > 0.25 ? 1 : -1, // 75% upvote bias
//       });
//     }
//   }

//   // BULK INSERT ALL VOTES
//   if (allVotes.length) {
//     const { error: voteError } = await supabase.from("votes").insert(allVotes);

//     if (voteError) {
//       console.error("❌ Voting seed error:", voteError);
//     } else {
//       console.log(`✅ ${allVotes.length} votes added`);
//     }
//   }
// }
// // seedDatabase()
// //   .then(() => {
//     //     console.log("✅ Seed script finished");
//     //     process.exit(0);
//     //   })
//     //   .catch((err) => {
//         //     console.error("❌ Seed script failed:", err);
//         //     process.exit(1);
//         //   });

//         // uncomment to seed
