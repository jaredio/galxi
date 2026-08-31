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
