// Code shown in the blog article improve-your-productivity-with-hmr.
import 'package:mineral/api.dart';

void main(List<String> args) async {
  print('Hello World !');

  final client = ClientBuilder()
      .setIntent(Intent.allNonPrivileged)
      .build();

  client.events.ready((bot) {
    client.logger.info('Bot prêt : ${bot.username}');
  });

  await client.init();
}
