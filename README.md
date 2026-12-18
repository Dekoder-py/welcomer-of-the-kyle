# Welcomer of the Kyle

A slack bot built on slack bolt using socket mode. It greets people joining [my channel](https://hackclub.enterprise.slack.com/archives/C09KB5MT6N6) and says cool stuff sometimes.

## Testing it

1. Join [my channel](https://hackclub.enterprise.slack.com/archives/C09KB5MT6N6) on the Hack Club slack. It should send a welcome message.
2. Say the following phrases for twenty one pilots references:

- a message that contains 'clancy'
- a message that contains any of: 'east' 'trench' 'keons'

## Running it locally

You will need the following env vars:

```.env
SLACK_BOT_TOKEN=xoxb-
SLACK_APP_TOKEN=xapp-
SLACK_SIGNING_SECRET=
CHANNEL_ID=
```

Then build and run the docker image:

```bash
docker build -t welcomer-of-the-kyle:latest
docker run -d welcomer-of-the-kyle:latest
```
