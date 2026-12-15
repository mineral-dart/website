// Code shown in the blog article improve-your-productivity-with-hmr.
import 'package:mineral/api.dart';

// lib/greeting.dart in the article.
void registerGreeting(Client client) {
  client.events.guild.messageCreate((message) async {
    if (message.authorIsBot) {
      return;
    }

    print('Message received: ${message.content}');
  });
}
