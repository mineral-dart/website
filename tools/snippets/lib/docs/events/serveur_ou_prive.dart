import 'package:mineral/api.dart';
import 'package:mineral/events.dart';

// #region guild_class
final class GuildPing extends GuildMessageCreateEvent {
  @override
  Future<void> handle(GuildMessage message) async {
    if (message.authorIsBot) {
      return;
    }

    if (message.content == '!ping') {
      final member = await message.resolveMember();
      await message.reply(MessageBuilder.text('Pong, ${member.username} !'));
    }
  }
}
// #endregion

// #region private_class
final class PrivatePing extends PrivateMessageCreateEvent {
  @override
  Future<void> handle(PrivateMessage message) async {
    if (message.authorIsBot) {
      return;
    }

    if (message.content == '!ping') {
      final user = await message.resolveUser();
      await message.reply(MessageBuilder.text('Pong, ${user.username} !'));
    }
  }
}
// #endregion

void registerFunctional(Client client) {
  // #region functional
  client.events.guild.messageCreate((message) async {
    if (message.authorIsBot) {
      return;
    }

    final guild = await message.resolveServer();
    client.logger.info('Message sur ${guild.name} : ${message.content}');
  });

  client.events.private.messageCreate((message) async {
    if (message.authorIsBot) {
      return;
    }

    final user = await message.resolveUser();
    client.logger.info('Message privé de ${user.username}');
  });
  // #endregion
}

// #region private_button
final class PrivateConfirmButton extends PrivateButtonClickEvent {
  @override
  String? get customId => 'confirm';

  @override
  Future<void> handle(PrivateButtonContext ctx) async {
    await ctx.interaction.reply(builder: MessageBuilder.text('Confirmé.'));
  }
}
// #endregion

void registerPrivateButtonMake(Client client) {
  // #region private_button_make
  client.events.make(Event.privateButtonClick, (
    PrivateButtonClickArgs args,
  ) async {
    await args.ctx.interaction.reply(builder: MessageBuilder.text('Confirmé.'));
  }, customId: 'confirm');
  // #endregion
}
