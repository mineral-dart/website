import 'package:mineral/api.dart';
import 'package:mineral_test/mineral_test.dart';
import 'package:test/test.dart';

Future<void> fail(GuildCommandContext ctx, CommandOptions options) async {
  throw StateError('boom');
}

void main() {
  late TestBot bot;

  setUp(() async => bot = await TestBot.create());
  tearDown(() => bot.dispose());

  test('/fail', () async {
    bot.client.commands.declare((command) {
      command
        ..setName('fail')
        ..setDescription('Fail')
        ..setHandle(fail);
    });

    // #region errors
    await bot.simulateCommand('fail', invokedBy: TestUserBuilder().build());

    expect(bot.errors, hasLength(1));
    expect(bot.errors.single.commandName, 'fail');
    // #endregion
  });
}
