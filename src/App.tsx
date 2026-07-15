import './App.css';

import { AppShell } from './app/AppShell';

const App = () => <AppShell />;
                  }
                />
              );
            })}
          </main>

          {nodeForm && (
            <NodeEditorPanel
              mode={nodeForm.mode}
              values={formValues}
              nodeType={nodeFormType}
              onLabelChange={handleLabelChange}
              onTypeChange={handleTypeChange}
              onClose={handleNodeFormClose}
              onSubmit={handleNodeFormSubmit}
              onDeleteNode={() => {
                if (nodeForm.mode === 'edit') {
                  requestNodeRemoval(nodeForm.nodeId);
                }
              }}
              nodeTypeOptions={nodeTypeOptions}
              profileDraft={nodeProfileDraft}
              profileSections={nodeProfileSections}
              onProfileFieldChange={handleNodeProfileFieldChange}
              connections={nodeEditorConnections}
              onConnectionRelationChange={handleConnectionRelationChange}
              onConnectionRemove={handleConnectionRemove}
              position={{ x: panelGeometry.x, y: panelGeometry.y }}
              size={{ width: panelGeometry.width, height: panelGeometry.height }}
              onMove={handlePanelMove}
              onResize={handlePanelResize}
              onToggleExpand={handlePanelToggleExpand}
              isExpanded={panelExpanded}
            />
          )}

          {!nodeForm && connectionForm && connectionEditorSelection && (
            <ConnectionEditorPanel
              relation={connectionForm.relation}
              onRelationChange={handleConnectionFormRelationChange}
              onSubmit={handleConnectionFormSubmit}
              onClose={handleConnectionFormClose}
              onDelete={() =>
                connectionForm.kind === 'node'
                  ? removeConnectionByKey(connectionForm.linkKey)
                  : removeGroupConnectionByKey(connectionForm.linkKey)
              }
              sourceEndpoint={connectionEditorSelection.source}
              targetEndpoint={connectionEditorSelection.target}
              onOpenSourceEndpoint={connectionEditorSourceOpen}
              onOpenTargetEndpoint={connectionEditorTargetOpen}
              position={{ x: panelGeometry.x, y: panelGeometry.y }}
              size={{ width: panelGeometry.width, height: panelGeometry.height }}
              onMove={handlePanelMove}
              onResize={handlePanelResize}
              onToggleExpand={handlePanelToggleExpand}
              isExpanded={panelExpanded}
            />
          )}

          {!nodeForm && !connectionForm && groupForm && (
            <GroupEditorPanel
              mode={groupForm.mode}
              values={groupFormValues}
              onTitleChange={handleGroupTitleChange}
              onTypeChange={handleGroupTypeChange}
              onClose={handleGroupFormClose}
              onSubmit={handleGroupFormSubmit}
              onDelete={groupForm.mode === 'edit' ? handleGroupDelete : undefined}
              position={{ x: panelGeometry.x, y: panelGeometry.y }}
              size={{ width: panelGeometry.width, height: panelGeometry.height }}
              onMove={handlePanelMove}
              onResize={handlePanelResize}
              onToggleExpand={handlePanelToggleExpand}
              isExpanded={panelExpanded}
              profileDraft={groupProfileDraft}
              profileSections={groupProfileSections}
              onProfileFieldChange={handleGroupProfileFieldChange}
            />
          )}

          {utilityToast && (
            <div className="utility-toast" role="status">
              {utilityToast.message}
            </div>
          )}
        </>
      ) : (
        <DashboardPage
          data={dashboardSummary!}
          nodes={nodes}
          groups={groups}
          links={links}
          groupLinks={groupLinks}
          onFocusOnCanvas={handleDashboardEntityFocus}
          profileContext={profileContext}
        />
      )}

      {pendingDeletion && (
        <div
          className="deletion-banner"
          role="alertdialog"
          aria-live="assertive"
          aria-label="Delete resource confirmation"
        >
          <div className="deletion-banner__body">
            <p>
              Delete <strong>{pendingDeletion.label}</strong>? This removes the{' '}
              {pendingDeletion.kind === 'node'
                ? 'resource and its connections.'
                : 'group, nested links, and placement data.'}
            </p>
            <div className="deletion-banner__actions">
              <button type="button" className="btn" onClick={cancelPendingDeletion}>
                Cancel
              </button>
              <button type="button" className="btn btn-danger" onClick={confirmPendingDeletion}>
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;






