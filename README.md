# JSM Queue Guardrail Agent

[![Apache 2.0 license](https://img.shields.io/badge/license-Apache%202.0-blue.svg?style=flat-square)](LICENSE)

[Best practices for managing queues at scale](https://support.atlassian.com/jira-service-management-cloud/docs/best-practices-for-managing-queues-at-scale/)
links the technical configuration of JSM queues
to the cognitive load on service agents:

> Queues are critical for service projects,
> since your agents use queues to categorize, prioritize, and take actions on work items.
> Queues also act as filters for work items.
> They can be set to show specific work items based on their type, status or something else,
> using [a JQL statement](https://support.atlassian.com/jira-service-desk-cloud/docs/use-advanced-search-with-jira-query-language-jql/).
>
> As teams grow,
> it is important for you,
> as a project admin to consider
> how you set up your queues
> so the team can manage work items efficiently,
> which includes managing load times but also mental load for your team.

Thus, from time-to-time,
one should example changes to JSM projects
that might affect the queue definitions.
Queues can become incoherent when there are changes to:
* work item types
* workflows
* custom fields and values
* Assets schemas & objects

The risks can surface in customer experience,
when:
* tickets get lost in the "cracks" between queues
* queues don't reflect what a service agent should work on next
* queues take too long to render for service agents
* there are too many, overly-specialized queues

This agent will read the JQL from JSM queue defintions for a service desk
and it will analyze the whole set of queries for insights.
By default, the agent has been instructed
to return a simple pass/fail result in a JSON payload
so the agent can be easily hooked into Jira Automation.

https://www.loom.com/share/89da6ab7a15f4ad58469ae7034a4bab6?sid=aa042e73-07e0-4571-9a89-1b76b95c4693

You can install it directly using
[this link](https://developer.atlassian.com/console/install/8fb10a64-ead1-4efc-a5a5-7f66df3c41b6?signature=AYABeLngt47spdJyalLGvEEIN%2BMAAAADAAdhd3Mta21zAEthcm46YXdzOmttczp1cy1lYXN0LTE6NzA5NTg3ODM1MjQzOmtleS83ZjcxNzcxZC02OWM4LTRlOWItYWU5Ny05MzJkMmNhZjM0NDIAuAECAQB4KVgoNesMySI2pXEz4J5S%2B4but%2FgpPvEEG0vL8V0Jz5cBpKhB26MRJXlN7Ndb0UdJxQAAAH4wfAYJKoZIhvcNAQcGoG8wbQIBADBoBgkqhkiG9w0BBwEwHgYJYIZIAWUDBAEuMBEEDNKfNvxi1G%2BnNldlKwIBEIA7WZ%2B%2BHqnzPBGeJ%2FkUpMAeiNx2jBhYG7ZdY0tlQXVheUBWjjnUWPKAbsH9%2BNyG80ipLwBQdJluvBmhBjcAB2F3cy1rbXMAS2Fybjphd3M6a21zOmV1LXdlc3QtMTo3MDk1ODc4MzUyNDM6a2V5LzU1OWQ0NTE2LWE3OTEtNDdkZi1iYmVkLTAyNjFlODY4ZWE1YwC4AQICAHig7hOcRWe1S%2BcRRsjD9q0WpZcapmXa1oPX3jm4ao883gEaQGtSKFruiGxAFTc77YMlAAAAfjB8BgkqhkiG9w0BBwagbzBtAgEAMGgGCSqGSIb3DQEHATAeBglghkgBZQMEAS4wEQQM1HAs2KAsFxkPSTKdAgEQgDsdjRUsHX7AyJxfJoOPGIgN4MNpHQWsrw%2B%2BdOMXSeVroEnMvUYzc%2FuwzgrGwIp1HoAeYPKU%2FgtpNZhLNgAHYXdzLWttcwBLYXJuOmF3czprbXM6dXMtd2VzdC0yOjcwOTU4NzgzNTI0MzprZXkvM2M0YjQzMzctYTQzOS00ZmNhLWEwZDItNDcyYzE2ZWRhZmRjALgBAgIAeBeusbAYURagY7RdQhCHwxFswh7l65V7cwKp%2BDc1WGoHATiHvLNNwFUsQ572oz%2B94lQAAAB%2BMHwGCSqGSIb3DQEHBqBvMG0CAQAwaAYJKoZIhvcNAQcBMB4GCWCGSAFlAwQBLjARBAxXVvHc2Q%2FOdrwTZFICARCAOzdd2RLxCYW5QI4vMZTpgNeXNbJSiLV1xcTAEseIX%2BV6JVicBu1E318yKztUePLpFJMjv0N5xQiJsGQ%2FAgAAAAAMAAAQAAAAAAAAAAAAAAAAAMm%2FDXiPXocTwMQExr6fyCP%2F%2F%2F%2F%2FAAAAAQAAAAAAAAAAAAAAAQAAADKUzP%2FB4cD%2BKtQGlEFm17hA0Nj9ryRPs3k0TYC33YG8R4KJb2eNDGKEGBO%2FNIFLIwIqcTZFHnNhFlGr9%2By2AZpyQ0I%3D&product=jira).
Once installed you can use it directly as a Forge Agent,
or you can make your own queue definition rules leveraging
the "fetch servicedesk with queues" [Action](https://support.atlassian.com/rovo/docs/agent-actions/).
You can learn from it directly by reading
the [agent instructions](./prompts/agent-instructions.md) (ie the prompt).
You can explore interactively with "no code".
Just copy/paste those instructions into [Rovo Agent instructions](https://support.atlassian.com/rovo/docs/write-instructions-for-your-agent/)
(Note: these Agent Instructions use the "fetch servicedesk with queues" Action,
which extracts the JQL from queue definitions).
You can explore as a "pro code" project by forking,
and modifying the prompt and code-based actions.

- **Rovo**. If you're new to Rovo,
[check out how it helps teams quickly discover knowledge across Atlassian and third-party SaaS apps with less time and effort.](https://www.atlassian.com/software/rovo)
- **Atlassian Forge**. If this is your first Forge app,
[try a simple "hello world" app first](https://go.atlassian.com/forge)

Questions?
Join the Rovo conversation in
[the Atlassian user community](https://community.atlassian.com/t5/Rovo/ct-p/rovo-atlassian-intelligence),
or the Forge conversation in
[the Atlassian developer community](https://community.developer.atlassian.com/c/rovo/138).

## Contributions

Contributions to the Forge Rovo JSM Queue Guardrail Agent repo are welcome!
Please see [CONTRIBUTING.md](CONTRIBUTING.md) for details.

## License

Copyright (c) 2025 Atlassian US., Inc.
Apache 2.0 licensed, see [LICENSE](LICENSE) file.

[![With ❤️ from Atlassian](https://raw.githubusercontent.com/atlassian-internal/oss-assets/master/banner-with-thanks-light.png)](https://www.atlassian.com)
