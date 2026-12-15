import 'package:mineral/api.dart';
import 'package:mineral/events.dart';

import 'package:mineral_landing_snippets/docs_en/mon_bot/lib/welcome/member_join.dart';

Future<void> registerClass() async {
  // #region register
  final client = ClientBuilder().build();

  client.register(MemberJoin.new);
  await client.init();
  // #endregion
}

void registerFunctional(Client client) {
  // #region functional
  client.events.guild.memberAdd((member, guild) async {
    final channel = await guild.channels.resolveSystemChannel();
    if (channel == null) {
      return;
    }

    await channel.send(
      MessageBuilder.text('Welcome to ${guild.name}, ${member.username}!'),
    );
  });
  // #endregion
}

void registerReady(Client client) {
  // #region ready
  client.events.ready((bot) {
    client.logger.info('${bot.username} is connected.');
  });
  // #endregion
}

void registerCustomId(Client client) {
  // #region custom_id_functional
  client.events.guild.buttonClick((ctx) async {
    await ctx.interaction.reply(
      builder: MessageBuilder.text('Ticket opened.'),
      ephemeral: true,
    );
  }, customId: 'open_ticket');
  // #endregion
}

void registerMake(Client client) {
  // #region make
  client.events.make(Event.typing, (TypingArgs args) {
    client.logger.info(
      '${args.typing.userId} is typing in ${args.typing.channelId}',
    );
  });
  // #endregion
}
