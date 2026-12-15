import 'package:mineral/api.dart';
import 'package:mineral/events.dart';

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
