import 'package:mineral/api.dart';
import 'package:mineral/events.dart';

Future<void> sendPoll(GuildTextChannel channel) async {
  // #region send
  final poll = PollBuilder()
      .setQuestion(question: 'Quel jour pour la réunion ?')
      .addAnswer(answer: 'Lundi', emoji: PartialEmoji.fromUnicode('📅'))
      .addAnswer(answer: 'Mercredi')
      .addAnswer(answer: 'Vendredi')
      .allowMultipleResponses(true)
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
  final channel = ctx.channel;
  if (channel is! GuildTextChannel) {
    return;
  }

  final poll = PollBuilder()
      .setQuestion(question: 'Pizza ou sushis ?')
      .addAnswer(answer: 'Pizza')
      .addAnswer(answer: 'Sushis')
      .build();

  await channel.sendPoll(poll);
  await ctx.interaction.reply(
    builder: MessageBuilder.text('Sondage publié.'),
    ephemeral: true,
  );
  // #endregion
}

void listenVotes(Client client) {
  // #region votes
  client.events.guild.pollVoteAdd((answer, user) async {
    client.logger.info(
      '${user.username} a voté pour la réponse ${answer.id} '
      '(${answer.voters.length} votants)',
    );
  });

  client.events.guild.pollVoteRemove((answer, user) async {
    client.logger.info('${user.username} a retiré son vote ${answer.id}');
  });
  // #endregion
}

// #region votes_class
final class PollVoteLogger extends GuildPollVoteAddEvent {
  @override
  Future<void> handle(answer, User user) async {
    print('${user.username} a voté pour la réponse ${answer.id}');
  }
}
// #endregion
