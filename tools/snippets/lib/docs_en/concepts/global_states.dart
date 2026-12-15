import 'package:mineral/api.dart';

import 'package:mineral_landing_snippets/docs_en/mon_bot/lib/poll/vote_counter.dart';
import 'package:mineral_landing_snippets/docs_en/mon_bot/lib/poll/vote_counter_contract.dart';

Future<void> run() async {
  // #region register
  final client = ClientBuilder().build();

  client.register<VoteCounterContract>(VoteCounter.new);
  await client.init();
  // #endregion
}

