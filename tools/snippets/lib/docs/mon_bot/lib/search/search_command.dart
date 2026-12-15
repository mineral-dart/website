import 'dart:async';

import 'package:mineral/api.dart';

final class SearchCommand implements CommandDeclaration {
  static const _catalog = [
    'Apple',
    'Apricot',
    'Banana',
    'Blueberry',
    'Cherry',
    'Mango',
    'Orange',
    'Peach',
  ];

  FutureOr<List<Choice>> complete(AutocompleteContext ctx) {
    final query = ctx.value.toLowerCase();

    return _catalog
        .where((item) => item.toLowerCase().contains(query))
        .map((item) => Choice(item, item))
        .toList();
  }

  Future<void> handle(GuildCommandContext ctx, CommandOptions options) async {
    final fruit = options.require<String>('fruit');

    await ctx.interaction.reply(
      builder: MessageBuilder.text('You picked $fruit.'),
      ephemeral: true,
    );
  }

  @override
  CommandDeclarationBuilder build() {
    return CommandDeclarationBuilder()
      ..setName('search')
      ..setDescription('Search the fruit catalog')
      ..addOption(Option.string(
        name: 'fruit',
        description: 'Start typing to see suggestions',
        required: true,
        autocomplete: true,
        onAutocomplete: complete,
      ))
      ..setHandle(handle);
  }
}
