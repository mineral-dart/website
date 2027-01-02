import 'package:mineral_landing_snippets/docs_en/mon_bot/lib/search/search_command.dart';
import 'package:mineral_test/mineral_test.dart';
import 'package:test/test.dart';

void main() {
  test('/search suggests the matching fruits', () async {
    final bot = await TestBot.create();
    addTearDown(bot.dispose);
    bot.client.register<SearchCommand>(SearchCommand.new);

    // #region autocomplete
    final choices = await bot.simulateAutocomplete(
      'search',
      option: 'fruit',
      typed: 'ap',
      invokedBy: TestUserBuilder().build(),
      in_: TestGuildBuilder().build(),
    );

    expect([for (final choice in choices) choice.value], ['Apple', 'Apricot']);
    // #endregion
  });
}
