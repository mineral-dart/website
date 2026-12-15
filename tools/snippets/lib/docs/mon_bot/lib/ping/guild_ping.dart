import 'package:mineral/api.dart';
import 'package:mineral/events.dart';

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
