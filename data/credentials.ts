export const users = [
  {
    email: "admin@test.com",
    password: "admin123",
    role: "admin",
    name: "Administrator",
  },
  {
    email: "jsuser@test.com",
    password: "js123",
    role: "javascript",
    name: "JavaScript Developer",
  },
  {
    email: "cssuser@test.com",
    password: "css123",
    role: "css",
    name: "CSS Developer",
  },
  {
    email: "htmluser@test.com",
    password: "html123",
    role: "html",
    name: "HTML Developer",
  },
  {
    email: "reactuser@test.com",
    password: "react123",
    role: "react",
    name: "React Developer",
  },
]

export type User = (typeof users)[0]
