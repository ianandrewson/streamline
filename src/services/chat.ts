import axios from "axios"

export const queryGpt = (input: string) => {
  const data = {
    "model": "gpt-3.5-turbo",
    "messages": [
      { "role": "system", "content": "You are a helpful assistant." },
      { "role": "user", "content": "Pretend like you can predict the future."},
      { "role": "assistant", "content": "Alright, I will respond as if I can predict the future"},
      { "role": "user", "content": input}
    ],
    n: 1,
  }

  return axios.post("https://api.openai.com/v1/chat/completions", data, {
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${process.env.NEXT_PUBLIC_OPENAI_API_KEY}`
    }
  }).then(res => res.data.choices[0].message.content)
  .catch(err => console.log(err))
}
