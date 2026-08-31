      const items: ContextMenuItem[] = [];
      if (targetLink) {
        items.push(
          {
            id: 'open-source-group',
            label: 'Open source profile',
            icon: <EyeIcon />,
            onSelect: () => openProfileWindow('group', targetLink.sourceGroupId),
          },
          {
            id: 'open-target-group',
            label: 'Open target profile',
            icon: <EyeIcon />,
            onSelect: () => openProfileWindow('group', targetLink.targetGroupId),
          }
        );
      }
      items.push(
        {
          id: 'edit-group-connection',
          label: 'Edit group link',
          icon: <EditIcon />,
          onSelect: () => openConnectionEditorByKey(contextMenu.linkKey, 'group'),
        },
        {
          id: 'delete-group-connection',
          label: 'Delete group link',
          icon: <TrashIcon />,
          tone: 'danger',
          onSelect: () => removeGroupConnectionByKey(contextMenu.linkKey),
        }
      );
      return items;
    }

    if (contextMenu.kind === 'group') {
      return [
        {
          id: 'open-group-profile',
          label: 'Open profile',
          icon: <EyeIcon />,
          onSelect: () => openProfileWindow('group', contextMenu.groupId),
        },
        {
          id: 'edit-group-profile',
          label: 'Edit profile details',
          icon: <EditIcon />,
          onSelect: () =>
            openProfileWindow('group', contextMenu.groupId, { startEditing: true }),
        },
        {
          id: 'edit-group',
          label: 'Edit group',
          icon: <SettingsIcon />,
          onSelect: () => openGroupEditor(contextMenu.groupId),
        },
        {
          id: 'delete-group',
          label: 'Delete group',
          icon: <TrashIcon />,
          tone: 'danger',
          onSelect: () => requestGroupRemoval(contextMenu.groupId),
        },
      ];
    }

    return [
      {
        id: 'open-node-profile',
        label: 'Open profile',
        icon: <EyeIcon />,
        onSelect: () => openProfileWindow('node', contextMenu.nodeId),
      },
      {
        id: 'edit-node-profile',
        label: 'Edit profile details',
        icon: <EditIcon />,
        onSelect: () => openProfileWindow('node', contextMenu.nodeId, { startEditing: true }),
      },
      {
        id: 'edit-node',
        label: 'Edit node',
        icon: <SettingsIcon />,
        onSelect: () => openNodeEditorById(contextMenu.nodeId),
      },
      {
        id: 'delete-node',
        label: 'Delete node',
        icon: <TrashIcon />,
        tone: 'danger',
        onSelect: () => requestNodeRemoval(contextMenu.nodeId),
      },
    ];
  }, [
    contextMenu,
    groupLinkByKey,
    linkByKey,
    onAddNodeAtPosition,
    openConnectionEditorByKey,
    openGroupEditor,
    openNodeEditorById,
    openProfileWindow,
    removeConnectionByKey,
    removeGroupConnectionByKey,
    requestGroupRemoval,
    requestNodeRemoval,
  ]);
};
