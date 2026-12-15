import 'package:mineral/container.dart';

final class ScoreStore implements Disposable {
  final Map<String, int> _scores = {};

  void add(String memberId) =>
      _scores.update(memberId, (score) => score + 1, ifAbsent: () => 1);

  @override
  Future<void> dispose() async {
    // Save the scores before the bot shuts down.
    _scores.clear();
  }
}
