---
name: gitnexus-guide
metadata:
  type: reference
---

# GitNexus Guide

Use GitNexus MCP tools for code intelligence in this repo.

## Read first
- `gitnexus://repo/building-vietnam/context`
- `gitnexus://repo/building-vietnam/processes`
- `gitnexus://repo/building-vietnam/clusters`

## Before editing a symbol
- Run impact analysis on the target symbol.
- Check callers, callees, and affected processes.
- Warn the user if risk is high.

## Before committing
- Run change detection to verify the affected scope.

## Related skills
- `gitnexus-exploring`
- `gitnexus-impact-analysis`
- `gitnexus-debugging`
- `gitnexus-refactoring`
- `gitnexus-cli`
