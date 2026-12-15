import 'package:mineral/api.dart';

import 'package:mineral_landing_snippets/docs_en/mon_bot/lib/game_night/join_button.dart';
import 'package:mineral_landing_snippets/docs_en/mon_bot/lib/suggestions/suggestion_modal.dart';
import 'package:mineral_landing_snippets/docs_en/mon_bot/lib/topics/topic_menu.dart';

Future<void> registerComponents() async {
  // #region register
  final client = ClientBuilder().build();

  client
    ..register(JoinButton.new)
    ..register(SuggestionModal.new)
    ..register(TopicMenu.new);
  await client.init();
  // #endregion
}

Future<void> sendFromClient(Client client, GuildCommandContext ctx) async {
  // #region get
  final button = client.components.get<JoinButton>('event_join');

  final message = MessageBuilder.text('Game night on Friday.')
    ..addButton(button.build());

  await ctx.interaction.reply(builder: message);
  // #endregion
}
