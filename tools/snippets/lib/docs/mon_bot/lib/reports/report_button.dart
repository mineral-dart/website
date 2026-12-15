import 'package:mineral/api.dart';
import 'package:mineral/events.dart';

final class ReportButton extends GuildButtonClickEvent {
  @override
  String? get customId => 'open_report';

  @override
  Future<void> handle(GuildButtonContext ctx) async {
    final modal = ModalBuilder('submit_report')
      ..setTitle('Signaler un problème')
      ..addText('Le signalement est transmis aux modérateurs.')
      ..addTextInput(
        customId: 'subject',
        label: 'Sujet',
        placeholder: 'En une phrase',
        maxLength: 100,
        isRequired: true,
      )
      ..addTextInput(
        customId: 'details',
        label: 'Détails',
        style: TextInputStyle.paragraph,
        minLength: 10,
        maxLength: 1000,
        isRequired: true,
      );

    await ctx.interaction.modal(modal);
  }
}
