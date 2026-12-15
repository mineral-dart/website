import 'package:mineral/api.dart';
import 'package:mineral/container.dart';
import 'package:mineral/events.dart';

import 'vote_counter_contract.dart';

final class PollResultsButton extends GuildButtonClickEvent with State {
  @override
  String? get customId => 'poll_results';

  @override
  Future<void> handle(GuildButtonContext ctx) async {
    final counts = state.read<VoteCounterContract>().state;

    await ctx.interaction.reply(
      builder: MessageBuilder.text(
        'Oui : ${counts['yes'] ?? 0} / Non : ${counts['no'] ?? 0}',
      ),
      ephemeral: true,
    );
  }
}
