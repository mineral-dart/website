import 'package:mineral/api.dart';
import 'package:mineral/events.dart';

void registerFunctional(Client client) {
  // #region functional
  client.events.guild.messageCreate((message) async {
    if (message.authorIsBot) {
      return;
    }

    final guild = await message.resolveServer();
    client.logger.info('Message in ${guild.name}: ${message.content}');
  });

  client.events.private.messageCreate((message) async {
    if (message.authorIsBot) {
      return;
    }

    final user = await message.resolveUser();
    client.logger.info('Direct message from ${user.username}');
  });
  // #endregion
}

void registerPrivateButtonMake(Client client) {
  // #region private_button_make
  client.events.make(Event.privateButtonClick, (
    PrivateButtonClickArgs args,
  ) async {
    await args.ctx.interaction.reply(builder: MessageBuilder.text('Confirmed.'));
  }, customId: 'confirm');
  // #endregion
}
