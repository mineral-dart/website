import 'package:mineral/api.dart';
import 'package:mineral/events.dart';

// #region class
final class MemberJoin extends GuildMemberAddEvent {
  @override
  Future<void> handle(Member member, Guild guild) async {
    final channel = await guild.channels.resolveSystemChannel();
    if (channel == null) {
      return;
    }

    await channel.send(
      MessageBuilder.text('Bienvenue sur ${guild.name}, ${member.username} !'),
    );
  }
}
// #endregion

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
      MessageBuilder.text('Bienvenue sur ${guild.name}, ${member.username} !'),
    );
  });
  // #endregion
}

void registerReady(Client client) {
  // #region ready
  client.events.ready((bot) {
    client.logger.info('${bot.username} est connecté.');
  });
  // #endregion
}

// #region custom_id_class
final class OpenTicketButton extends GuildButtonClickEvent {
  @override
  String? get customId => 'open_ticket';

  @override
  Future<void> handle(GuildButtonContext ctx) async {
    await ctx.interaction.reply(
      builder: MessageBuilder.text('Ticket ouvert.'),
      ephemeral: true,
    );
  }
}
// #endregion

void registerCustomId(Client client) {
  // #region custom_id_functional
  client.events.guild.buttonClick((ctx) async {
    await ctx.interaction.reply(
      builder: MessageBuilder.text('Ticket ouvert.'),
      ephemeral: true,
    );
  }, customId: 'open_ticket');
  // #endregion
}

void registerMake(Client client) {
  // #region make
  client.events.make(Event.typing, (TypingArgs args) {
    client.logger.info(
      '${args.typing.userId} écrit dans ${args.typing.channelId}',
    );
  });
  // #endregion
}
