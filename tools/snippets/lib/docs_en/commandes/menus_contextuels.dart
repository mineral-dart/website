import 'package:mineral/api.dart';

import 'package:mineral_landing_snippets/docs_en/mon_bot/lib/quote/quote_command.dart';
import 'package:mineral_landing_snippets/docs_en/mon_bot/lib/user_info/user_info_command.dart';

Future<void> register() async {
  // #region register
  final client = ClientBuilder().build();

  client
    ..register(UserInfoCommand.new)
    ..register(QuoteCommand.new);
  await client.init();
  // #endregion
}
