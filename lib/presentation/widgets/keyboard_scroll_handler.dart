import 'package:flutter/material.dart';
import 'package:flutter/services.dart';

class KeyboardScrollHandler extends StatefulWidget {
  final Widget child;
  final ScrollController? scrollController;
  final double scrollAmount;

  const KeyboardScrollHandler({
    Key? key,
    required this.child,
    this.scrollController,
    this.scrollAmount = 100.0,
  }) : super(key: key);

  @override
  _KeyboardScrollHandlerState createState() => _KeyboardScrollHandlerState();
}

class _KeyboardScrollHandlerState extends State<KeyboardScrollHandler> {
  final FocusNode _focusNode = FocusNode();

  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addPostFrameCallback((_) {
      _focusNode.requestFocus();
    });
  }

  @override
  void dispose() {
    _focusNode.dispose();
    super.dispose();
  }

  KeyEventResult _handleKeyEvent(FocusNode node, KeyEvent event) {
    if (event is KeyDownEvent) {
      final ScrollController? controller = widget.scrollController;
      if (controller != null && controller.hasClients) {
        if (event.logicalKey == LogicalKeyboardKey.arrowDown) {
          controller.animateTo(
            (controller.offset + widget.scrollAmount).clamp(
              0.0,
              controller.position.maxScrollExtent,
            ),
            duration: const Duration(milliseconds: 200),
            curve: Curves.easeOut,
          );
          return KeyEventResult.handled;
        } else if (event.logicalKey == LogicalKeyboardKey.arrowUp) {
          controller.animateTo(
            (controller.offset - widget.scrollAmount).clamp(
              0.0,
              controller.position.maxScrollExtent,
            ),
            duration: const Duration(milliseconds: 200),
            curve: Curves.easeOut,
          );
          return KeyEventResult.handled;
        }
      }
    }
    return KeyEventResult.ignored;
  }

  @override
  Widget build(BuildContext context) {
    return Focus(
      focusNode: _focusNode,
      autofocus: true,
      onKeyEvent: _handleKeyEvent,
      child: widget.child,
    );
  }
}

