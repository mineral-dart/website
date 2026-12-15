
import 'package:mineral/api.dart';


// #region other_options
List<Choice> completeCity(AutocompleteContext ctx) {
  final country = ctx.options['country'] as String?;
  final cities = switch (country) {
    'fr' => ['Paris', 'Lyon', 'Marseille'],
    'it' => ['Rome', 'Milan', 'Naples'],
    _ => <String>[],
  };

  return cities
      .where((city) => city.toLowerCase().startsWith(ctx.value.toLowerCase()))
      .map((city) => Choice(city, city))
      .toList();
}
// #endregion

void declareTravel(Client client) {
  client.commands.declare((command) {
    command
      ..setName('travel')
      ..setDescription('Plan a trip')
      ..addOption(ChoiceOption.string(
        name: 'country',
        description: 'Country',
        required: true,
        choices: [Choice('France', 'fr'), Choice('Italy', 'it')],
      ))
      ..addOption(Option.string(
        name: 'city',
        description: 'City',
        required: true,
        autocomplete: true,
        onAutocomplete: completeCity,
      ))
      ..setHandle((GuildCommandContext ctx, CommandOptions options) async {
        await ctx.interaction.reply(
          builder: MessageBuilder.text(options.require<String>('city')),
        );
      });
  });
}
