import 'package:mineral/api.dart';

void register(Client client) {
  // #region message_functional
  client.events.guild.messageCreate((message) async {
    if (message.authorIsBot) return;

    if (message.content == '!ping') {
      await message.reply(MessageBuilder.text('Pong!'));
    }
  });
  // #endregion
}
