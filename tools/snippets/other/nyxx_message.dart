import 'package:nyxx/nyxx.dart';

Future<void> main() async {
  final client = await Nyxx.connectGateway(
    'TOKEN',
    GatewayIntents.allUnprivileged | GatewayIntents.messageContent,
  );

  // #region nyxx_message
  client.onMessageCreate.listen((event) async {
    final author = event.message.author;
    if (author is User && author.isBot) return;

    if (event.message.content == '!ping') {
      await event.message.channel.sendMessage(
        MessageBuilder(content: 'Pong!'),
      );
    }
  });
  // #endregion
}
