import type { User, Chat, Article, FoodLogItem, MoodLogItem, JournalEntry, Achievement } from "./types";

export const users: { [key: string]: User } = {
  patient: {
    id: "user_patient_01",
    name: "Alex",
    avatar: "https://i.pravatar.cc/150?u=alex",
    role: "patient",
  },
  nutritionist: {
    id: "user_nutritionist_01",
    name: "Dr. Evelyn Reed",
    avatar: "https://i.pravatar.cc/150?u=evelyn",
    role: "nutritionist",
  },
  psychologist: {
    id: "user_psychologist_01",
    name: "Dr. Ben Carter",
    avatar: "https://i.pravatar.cc/150?u=ben",
    role: "psychologist",
  },
};

export const chats: Chat[] = [
  {
    contact: users.nutritionist,
    messages: [
      {
        id: "msg1",
        sender: users.nutritionist,
        recipient: users.patient,
        text: "Hi Alex, just checking in. How have you been feeling about your meal plan this week?",
        timestamp: "2024-07-29T10:00:00Z",
      },
      {
        id: "msg2",
        sender: users.patient,
        recipient: users.nutritionist,
        text: "Hi Dr. Reed! It's been mostly good. I struggled a bit over the weekend but I'm back on track.",
        timestamp: "2024-07-29T10:05:00Z",
      },
      {
        id: "msg3",
        sender: users.nutritionist,
        recipient: users.patient,
        text: "That's completely normal. Progress isn't always linear. I'm here to help if you want to talk about it.",
        timestamp: "2024-07-29T10:06:00Z",
      },
    ],
  },
  {
    contact: users.psychologist,
    messages: [
      {
        id: "msg4",
        sender: users.psychologist,
        recipient: users.patient,
        text: "Hello Alex, looking forward to our session on Wednesday. Remember to jot down any thoughts or feelings you want to discuss.",
        timestamp: "2024-07-28T14:30:00Z",
      },
      {
        id: "msg5",
        sender: users.patient,
        recipient: users.psychologist,
        text: "Will do, Dr. Carter. Thanks for the reminder.",
        timestamp: "2024-07-28T16:00:00Z",
      },
    ],
  },
];

export const articles: Article[] = [
  {
    slug: "understanding-mindful-eating",
    title: "Understanding Mindful Eating",
    description: "Learn how to listen to your body's hunger and fullness cues.",
    content: "Mindful eating is a powerful practice that can help you reconnect with your body's natural signals. It involves paying full attention to the experience of eating and drinking, both inside and outside the body. This includes noticing the colors, smells, textures, and flavors of your food; chewing slowly; and getting in touch with your body's hunger and fullness cues. By practicing mindful eating, you can develop a healthier, more balanced relationship with food.",
    imageId: "1",
    author: "Dr. Evelyn Reed",
    date: "July 20, 2024",
    tags: ["Mindfulness", "Nutrition"],
  },
  {
    slug: "building-a-healthy-plate",
    title: "Building a Healthy Plate",
    description: "A guide to balanced meals that nourish your body and mind.",
    content: "Creating a balanced plate is less about restriction and more about inclusion. Aim to fill half your plate with a variety of colorful vegetables, a quarter with lean protein (like chicken, fish, beans, or tofu), and a quarter with whole grains or complex carbohydrates (like brown rice, quinoa, or sweet potatoes). Healthy fats, from sources like avocado, nuts, and olive oil, are also essential. This approach ensures you're getting a wide range of nutrients to support both physical and mental well-being.",
    imageId: "2",
    author: "Dr. Evelyn Reed",
    date: "July 15, 2024",
    tags: ["Nutrition", "Healthy Habits"],
  },
  {
    slug: "the-power-of-journaling",
    title: "The Power of Journaling in Recovery",
    description: "How writing can be a tool for self-discovery and healing.",
    content: "Journaling is a therapeutic tool that provides a safe space to explore your thoughts and feelings without judgment. In the context of eating disorder recovery, it can help you identify triggers, challenge negative self-talk, and track your progress. You can write about your daily experiences, your emotions surrounding food, or your hopes for the future. There are no rules – the goal is simply to create an honest and compassionate dialogue with yourself.",
    imageId: "3",
    author: "Dr. Ben Carter",
    date: "July 10, 2024",
    tags: ["Coping Skills", "Mental Health"],
  },
  {
    slug: "finding-your-support-system",
    title: "Finding Your Support System",
    description: "The importance of connection on the path to recovery.",
    content: "Recovery is not a journey you have to take alone. A strong support system – including friends, family, therapists, and support groups – is invaluable. These are the people who can offer encouragement, listen without judgment, and remind you of your strength on difficult days. Don't be afraid to reach out and let people know what you need. Connection is a fundamental human need and a cornerstone of lasting recovery.",
    imageId: "4",
    author: "Dr. Ben Carter",
    date: "July 5, 2024",
    tags: ["Support", "Community"],
  },
];

export const initialFoodLog: FoodLogItem[] = [
  { id: 1, name: "Oatmeal with berries", calories: 350, meal: "Breakfast" },
  { id: 2, name: "Apple", calories: 95, meal: "Snacks" },
  { id: 3, name: "Grilled Chicken Salad", calories: 450, meal: "Lunch" },
  { id: 4, name: "Greek Yogurt", calories: 150, meal: "Snacks" },
];

export const moodLog: MoodLogItem[] = [
  { date: "2024-07-22", mood: "Happy", rating: 5 },
  { date: "2024-07-23", mood: "Calm", rating: 4 },
  { date: "2024-07-24", mood: "Okay", rating: 3 },
  { date: "2024-07-25", mood: "Happy", rating: 5 },
  { date: "2024-07-26", mood: "Anxious", rating: 2 },
  { date: "2024-07-27", mood: "Okay", rating: 3 },
  { date: "2024-07-28", mood: "Calm", rating: 4 },
];

export const journalEntries: JournalEntry[] = [
  {
    id: "entry_1",
    title: "A Good Day",
    content: "Today felt like a small victory. I ate my meals without too much anxiety and even enjoyed a walk outside. I'm trying to focus on these positive moments.",
    date: "2024-07-28",
    mood: "Happy",
  },
  {
    id: "entry_2",
    title: "Struggled with lunch",
    content: "Lunch was tough today. The negative thoughts were loud. I used one of the breathing exercises Dr. Carter taught me, and it helped a little. It's frustrating, but I didn't give up.",
    date: "2024-07-26",
    mood: "Anxious",
  },
  {
    id: "entry_3",
    title: "Feeling Hopeful",
    content: "Talked with Dr. Reed today and she was really encouraging. We adjusted my meal plan slightly. Feeling hopeful about the coming week and my ability to stick with it.",
    date: "2024-07-24",
    mood: "Calm",
  },
];

export const achievements: Achievement[] = [
    {
      id: "ach_1",
      title: "First Step",
      description: "Completed your first journal entry.",
      icon: "Star",
      achieved: true,
      dateAchieved: "2024-07-24",
    },
    {
      id: "ach_2",
      title: "Consistent Journaling",
      description: "Wrote in your journal for 3 days in a row.",
      icon: "Award",
      achieved: true,
      dateAchieved: "2024-07-26",
    },
    {
      id: "ach_3",
      title: "Mindful Master",
      description: "Logged your mood every day for a week.",
      icon: "Trophy",
      achieved: true,
      dateAchieved: "2024-07-28",
    },
    {
      id: "ach_4",
      title: "Meal Plan Pro",
      description: "Followed your meal plan for a full week.",
      icon: "Award",
      achieved: false,
    },
    {
      id: "ach_5",
      title: "Resource Explorer",
      description: "Read 3 articles from the resource library.",
      icon: "Star",
      achieved: false,
    },
    {
        id: "ach_6",
        title: "Creative Chef",
        description: "Generated your first AI meal plan.",
        icon: "Sparkles",
        achieved: false,
    }
];
