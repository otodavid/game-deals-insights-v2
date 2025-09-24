# Game Deal Insights
## Introduction
This is a dashboard that gives users the insight on game deals from different game stores. It mainly shows the lowest discount prices and the store which has it. For this dashboard, the focus is mainly on 5 major game stores. It uses the IsThereAnyDeal API (2.7.0) to get its data.

## Ideas for future improvements
I think it still needs a lot of work. Asides things like improving code quality, having tests for components, better error handling and messages, better performance from API calls; in terms of features, these are some:
- Suggestions when searching for games
- Having a filter and sort button that works
- A functional price alert where users can set up a price target and then be able to monitor it (or get a mail/notification when target is met)
- Idealy, a separate page for paging through data and searched data
- Giving users the freedom to choose what store they want to look at
- Visual comparison of prices between stores (some people shop at certain stores)
- Light/dark mode
- Might convert it to just a regular site

## Running Locally
- Download or clone the repository
- Install all dependencies
```bash
npm install
# or
yarn install
# or
pnpm install
# or
bun install
```
- Then, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```
