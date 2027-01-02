import 'package:mineral/api.dart';

Future<void> sendPoll(GuildTextChannel channel) async {
  // #region send
  final poll = PollBuilder()
      .setQuestion(question: 'Which day for the meeting?')
      .addAnswer(answer: 'Monday', emoji: PartialEmoji.fromUnicode('📅'))
      .addAnswer(answer: 'Wednesday')
      .addAnswer(answer: 'Friday')
      .allowMultipleResponses(true)
      .setExpireAt(const Duration(hours: 48))
      .build();

  final message = await channel.sendPoll(poll);
  // #endregion
  print(message.id);
}

Future<void> fromCommand(
  GuildCommandContext ctx,
  CommandOptions options,
) async {
  // #region command
  final channel = await ctx.resolveChannel();
  if (channel is! GuildTextChannel) {
    return;
  }

  final poll = PollBuilder()
      .setQuestion(question: 'Pizza or sushi?')
      .addAnswer(answer: 'Pizza')
      .addAnswer(answer: 'Sushi')
      .build();

  await channel.sendPoll(poll);
  await ctx.interaction.reply(
    builder: MessageBuilder.text('Poll posted.'),
    ephemeral: true,
  );
  // #endregion
}

void listenVotes(Client client) {
  // #region votes
  client.events.guild.pollVoteAdd((answer, user) async {
    client.logger.info(
      '${user.username} voted for answer ${answer.id} '
      '(${answer.voters.length} voters)',
    );
  });

  client.events.guild.pollVoteRemove((answer, user) async {
    client.logger.info('${user.username} removed their vote ${answer.id}');
  });
  // #endregion
}
