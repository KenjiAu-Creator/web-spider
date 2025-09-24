/** https://carbonate.dev/blog/posts/setting-up-puppeteer-and-typescript-in-jest  */

/** @type {import('ts-jest').JestConfigWithTsJest} */
// const tsPreset = require('ts-jest/jest-preset');
// const puppeteerPreset = require('jest-puppeteer/jest-preset');

const config = {
  preset: 'ts-jest',
  roots: ["<rootDir>/src"],
  testEnvironment: 'node',
  moduleFileExtensions: ['ts', "js"], // File extensions Jest should look for
}

export default config;