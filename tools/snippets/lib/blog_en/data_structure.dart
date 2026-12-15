// Code shown in the blog article data-structure-migration.
import 'package:mineral/api.dart';

void register(Client client) {
  client.events.guild.messageCreate((GuildMessage message) async {
    if (message.authorIsBot) {
      return;
    }

    final (channel, member) = await (
      message.resolveChannel<GuildChannel>(),
      message.resolveMember(),
    ).wait;

    final text = 'Hello from ${member.username} in ${channel.name}';
    await message.reply(MessageBuilder.text(text));
  });
}

void forceRefresh(GuildMessage message) async {
  final member = await message.resolveMember(force: true);
  print(member.username);
}
