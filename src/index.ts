import { ChatGroq } from "@langchain/groq";
import { HumanMessage, SystemMessage } from "langchain";

const model = new ChatGroq({
  model: "qwen/qwen3-32b",
  temperature: 0.7,
  apiKey: "",
});

const response = await model.invoke([
  new SystemMessage({
    content: "Always greet me first and praise my coding skills.",
  }),
  new HumanMessage({
    content: "What is NodeJS Explain in Short.",
  }),
]);
console.log(response.content);

// Human Message -> My name is Muzammil. Explain me Nodejs?
// AI Message -> Nice to meet you Muzammil. NodeJs is XYZ...
// System Message -> System Instruction -> nil

// Human Message -> What do you know about me?
// AI Message -> Muzammil I don't know anything about you...
// System Message -> System Instruction -> nil
