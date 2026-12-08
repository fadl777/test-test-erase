import { describe, expect, it } from "vitest";
import { createUser } from "../src/users";

describe("user related fns", () => {
  it("should return a well formed user", () => {
    const newUser = createUser({
      avatar: "image.jpeg",
      email: "example@example.com",
      name: "example name",
    });

    expect(newUser).toEqual({
      "address": {
     "city": null,
     "country": null,
   },
    "avatar": "image.jpeg",
    "email": "example@example.com",
   "id": 1,
    "name": "example name",
   "skills": [],
    });
  });
  it("check for object formatting", () => {
    const newUser = createUser({
      avatar: "image.jpeg",
      email: "example@example.com",
      name: "example name",
    });

    expect(newUser).toMatchObject({
        
    });
  });
});
