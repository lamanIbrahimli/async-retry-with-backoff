# retry-with-backoff

A small, framework-agnostic utility for retrying async operations
using exponential backoff.

## Problem

Temporary failures such as network issues, timeouts, or backend
instability can cause async operations to fail.
Retrying immediately increases server load and worsens rate limits.

## Solution

This utility retries a failing async function using exponential backoff,
adding increasing delays between attempts and stopping after a defined limit.

## Features

- Exponential backoff strategy
- Configurable retry count and base delay
- Optional retry condition filter
- Fully typed with TypeScript
- Framework-agnostic

## Recommended Retry Solutions by Context

| Context                   | Recommendation      |
|---------------------------|---------------------|
| React frontend            | TanStack Query      |
| Axios                     | axios-retry         |
| Fetch / generic async     | p-retry             |
| Node backend              | got                 |
| Custom logic              | Custom implementation (this utility) |

## Usage

```ts
await retryWithBackoff(() => fetch("/api/data"), {
  retries: 3,
  baseDelay: 500,
});


