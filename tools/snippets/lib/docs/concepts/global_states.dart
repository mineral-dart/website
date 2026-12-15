import 'package:mineral/api.dart';
import 'package:mineral/container.dart';
import 'package:mineral/events.dart';

// #region contract
abstract interface class VoteCounterContract
    implements GlobalState<Map<String, int>> {
  void voteYes();
  void voteNo();
}
// #endregion

// #region implementation
final class VoteCounter implements VoteCounterContract {
  int _yes = 0;
  int _no = 0;

  @override
  Map<String, int> get state => {'yes': _yes, 'no': _no};

  @override
  void voteYes() => _yes++;

  @override
  void voteNo() => _no++;
}
// #endregion

Future<void> run() async {
  // #region register
  final client = ClientBuilder().build();

  client.register<VoteCounterContract>(VoteCounter.new);

  await client.init();
  // #endregion
}

// #region write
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
// #endregion

// #region read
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
// #endregion
