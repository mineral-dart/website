import 'package:mineral/api.dart';
import 'package:mineral/container.dart';
import 'package:mineral/events.dart';

import 'vote_counter_contract.dart';

final class VoteYesButton extends GuildButtonClickEvent with State {
  @override
  String? get customId => 'poll_vote:yes';

  @override
  Future<void> handle(GuildButtonContext ctx) async {
    state.read<VoteCounterContract>().voteYes();

    await ctx.interaction.reply(
      builder: MessageBuilder.text('Vote enregistré.'),
      ephemeral: true,
    );
  }
}
