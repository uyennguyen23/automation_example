import { fakerEN_AU as faker } from "@faker-js/faker";

export default class DataHelper {
  static getRandomSentence(max = 3, min = 1): string {
    return faker.lorem.words({ max: max, min: min })
  }

  static validAPIKeyEx(max = 10000000, min = 1): string {
    return `sk-${faker.number.int({max: max, min: min})}`
  }

  static notLatin1APIKey(max = 10000000, min = 1): string  {
    return `sk-中${faker.number.int({max: max, min: min})}`
  }

  static getRandomNumber(max = 1000000, min = 1): number {
    return faker.number.int({max: max, min: min})
  }
}
