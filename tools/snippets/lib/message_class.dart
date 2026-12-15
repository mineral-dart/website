import 'package:mineral/api.dart';
import 'package:mineral/events.dart';

// #region message_class
final class PingListener extends GuildMessageCreateEvent {
  @override
  Future<void> handle(GuildMessage message) async {
    if (message.authorIsBot) return;

    if (message.content == '!ping') {
      await message.reply(MessageBuilder.text('Pong!'));
    }
  }
}
// #endregion

void register(Client client) {
  // #region message_class_register
  client.register(PingListener.new);
  // #endregion
}
